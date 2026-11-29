/**
 *  @class GraphLang.Shapes.Basic.Loop2.Sequence
 *  @author Ing. Lubomir Jagos
 *  @description Flat sequence structure (same as LabVIEW flat sequence). Sequence contains frames
 *  (GraphLang.Shapes.Basic.Loop2.SequenceFrame) placed from left to right, frames are executed in this order,
 *  next frame starts after previous frame finished.
 *
 *  Tunnels are on frames, not on sequence:
 *      - wire from outside of sequence into frame k -> LEFT tunnel on frame k
 *      - wire from frame i into frame j -> RIGHT tunnel on frame i -> LEFT tunnel on frame j
 *      - wire from frame k out of sequence -> RIGHT tunnel on frame k
 *  Sequence itself is not loop (isLoop() returns false), but tunnel detection finds its frames through getVisibleLoopAndMultilayered().
 *
 *  Use right click context menu to add or delete frame.
 */
GraphLang.Shapes.Basic.Loop2.Sequence = GraphLang.Shapes.Basic.Loop2.extend({
  NAME: "GraphLang.Shapes.Basic.Loop2.Sequence",

  init:function(attr, setter, getter)
  {
    this._super( $.extend({
      color: "#8A6D3B",
      stroke: 3,
      bgColor: "#D8C8A8"
    },attr), setter, getter);

    this.persistPorts=false;

    this.userData.executionOrder = 1;
    this.userData.wasTranslatedToCppCode = false;
    this.userData.isLoop = false;
    this.userData.isSequence = true;

    //DEFAULT dimension
    this.setWidth(300);
    this.setHeight(140);

    //frames layout inside sequence
    this.padding = 6;
    this.gap = 10;      //space between frames, there are tunnels between frames
    this.frames = new draw2d.util.ArrayList();

    //frames follow sequence size in setDimension(), sequence move is applied to frames by jailhouse setPosition()

    //top label to hold and move sequence (same as for loops)
    this.addTopLabel();

    //CONTEXT MENU
    this.on("contextmenu", function(emitter, event){
      $.contextMenu({
          selector: 'body',
          events:
          {
              hide:function(){ $.contextMenu( 'destroy' ); }
          },

          //these functions are run after user click on some context menu option
          callback: $.proxy(function(key, options)
          {
             switch(key){
             case "add frame":
                 emitter.addFrame();
                 break;
             case "add frame before":
                 emitter.addFrame(emitter.getFrameIndexAt(event.x));
                 break;
             case "delete frame":
                 emitter.removeFrame(emitter.getFrameIndexAt(event.x));
                 break;
             default:
                 break;
             }
          },this),
          x:event.x,
          y:event.y,
          items:
          {
              "add frame": {name: "Add frame after last"},
              "add frame before": {name: "Add frame before this"},
              "sep1": "---------",
              "delete frame": {name: "Delete this frame"}
          }
      });
    });
  },

  addTopLabel: function(){
    this.add(
        new draw2d.shape.basic.Label({text: "Sequence"}),
        new draw2d.layout.locator.TopLocator(this)
    );
  },

  isSequence: function(){
    return true;
  },

  getAllFrames: function(){
    return this.frames;
  },

  getFrame: function(frameIndex){
    return this.frames.get(frameIndex);
  },

  /**
   * @method getFrameIndexAt
   * @param {number} canvasX - x coordinate on canvas (ie. from context menu event)
   * @returns {number} index of frame at x coordinate, or nearest frame, -1 if there are no frames
   */
  getFrameIndexAt: function(canvasX){
    if (this.frames.getSize() == 0) return -1;
    let foundIndex = -1;
    let foundDistance = Infinity;
    this.frames.each(function(frameIndex, frameObj){
      let distance = 0;
      if (canvasX < frameObj.getAbsoluteX()) distance = frameObj.getAbsoluteX() - canvasX;
      else if (canvasX > frameObj.getAbsoluteX() + frameObj.getWidth()) distance = canvasX - frameObj.getAbsoluteX() - frameObj.getWidth();
      if (distance < foundDistance){
        foundDistance = distance;
        foundIndex = frameIndex;
      }
    });
    return foundIndex;
  },

  /**
   * @method addFrame
   * @param {number} [insertIndex=-1] - position where frame is inserted, -1 means after last frame
   * @description Creates new frame, sequence is made wider so other frames keep their width.
   * @returns {GraphLang.Shapes.Basic.Loop2.SequenceFrame}
   */
  addFrame: function(insertIndex = -1){
    let canvasObj = this.getCanvas() ? this.getCanvas() : appCanvas;
    let newFrame = new GraphLang.Shapes.Basic.Loop2.SequenceFrame();
    newFrame.userData.owner = this.getId();

    let frameWidth = 0;
    if (this.frames.getSize() > 0){
      frameWidth = this.frames.first().getWidth();
      this.allowAutoResize = true;
      this.setWidth(this.getWidth() + frameWidth + this.gap);
      this.allowAutoResize = false;
    }

    canvasObj.add(newFrame, this.getAbsoluteX() + this.padding, this.getAbsoluteY() + this.padding);
    this.assignFigure(newFrame);

    if (insertIndex < 0 || insertIndex >= this.frames.getSize()) this.frames.push(newFrame);
    else this.frames.insertElementAt(newFrame, insertIndex);

    this.updateFrames();
    this.bringsAllFramesToFront();
    return newFrame;
  },

  /**
   * @method removeFrame
   * @param {number} frameIndex
   * @description Delete frame together with all nodes inside it and wires connected to its tunnels, last frame is never deleted.
   */
  removeFrame: function(frameIndex){
    if (this.frames.getSize() <= 1) return;
    if (frameIndex < 0 || frameIndex >= this.frames.getSize()) return;
    let frameObj = this.frames.get(frameIndex);
    let canvasObj = frameObj.getCanvas();
    let cmdStack = canvasObj.getCommandStack();

    //wires going through tunnels of this frame
    frameObj.getChildren().clone().each(function(childIndex, childObj){
      if (typeof childObj.isTunnel === "function" && childObj.isTunnel() === true){
        childObj.getPorts().each(function(portIndex, portObj){
          portObj.getConnections().clone().each(function(connIndex, connObj){
            GraphLang.Utils.deleteWireWithDanglingTunnels(connObj);
          });
        });
      }
    });

    //nodes inside frame
    frameObj.getAssignedFigures().clone().each(function(figureIndex, figureObj){
      if (figureObj.getCanvas() === null) return;
      frameObj.unassignFigure(figureObj);
      cmdStack.execute(new draw2d.command.CommandDelete(figureObj));
    });

    let frameWidth = frameObj.getWidth();
    this.frames.remove(frameObj);
    this.unassignFigure(frameObj);
    if (frameObj.getCanvas() !== null) cmdStack.execute(new draw2d.command.CommandDelete(frameObj));

    //frames are placed first, sequence can't be smaller than its assigned frames
    let newWidth = Math.max(60, this.getWidth() - frameWidth - this.gap);
    this.updateFrames(newWidth);
    this.allowAutoResize = true;
    this.setWidth(newWidth);
    this.allowAutoResize = false;
    this.updateFrames();
  },

  /**
   * @method updateFrames
   * @param {number|null} [sequenceWidth=null] - width used for layout, null means current sequence width
   * @description Place frames from left to right inside sequence with same width and full height.
   */
  updateFrames: function(sequenceWidth = null){
    if (!this.frames) return;
    if (sequenceWidth === null) sequenceWidth = this.getWidth();
    let framesCount = this.frames.getSize();
    if (framesCount == 0) return;

    let sequencePadding = this.padding;
    let framesGap = this.gap;
    let framesWidth = sequenceWidth - 2*sequencePadding - framesGap*(framesCount - 1);
    let frameWidth = Math.max(20, Math.floor(framesWidth / framesCount));
    let frameHeight = Math.max(20, Math.floor(this.getHeight() - 2*sequencePadding));
    let absX = this.getAbsoluteX();
    let absY = this.getAbsoluteY();

    this.frames.each(function(frameIndex, frameObj){
        frameObj.setDraggable(false);
        frameObj.setSelectable(false);
        let newX = absX + sequencePadding + frameIndex * (frameWidth + framesGap);
        let newY = absY + sequencePadding;

        //frame is jailhouse, setPosition() moves also nodes inside frame (ie. when new frame is inserted before)
        frameObj.allowAutoResize = true;
        //frame must stay inside sequence region all the time, so it's first made smaller, then moved and then made bigger
        frameObj.setDimension(Math.min(frameWidth, frameObj.getWidth()), Math.min(frameHeight, frameObj.getHeight()));
        frameObj.setPosition(newX, newY);
        frameObj.setDimension(frameWidth, frameHeight);
        frameObj.allowAutoResize = false;
    });
  },

  /*
   *  Minimal size of sequence is given by nodes inside frames (frames have same width), not by frames itself,
   *  otherwise sequence couldn't be made smaller as frames fill it whole.
   */
  getMinWidth: function(){
    if (!this.frames) return 50;   //called from constructor before frames exist
    let minFrameWidth = 40;
    this.frames.each(function(frameIndex, frameObj){
      frameObj.getAssignedFigures().each(function(figureIndex, figureObj){
        if (figureObj instanceof draw2d.Connection) return;
        minFrameWidth = Math.max(minFrameWidth, figureObj.getBoundingBox().getRight() - frameObj.getAbsoluteX() + 10);
      });
    });
    let framesCount = Math.max(1, this.frames.getSize());
    return 2*this.padding + framesCount*minFrameWidth + (framesCount - 1)*this.gap;
  },

  getMinHeight: function(){
    if (!this.frames) return 50;
    let minHeight = 40;
    let sequenceObj = this;
    this.frames.each(function(frameIndex, frameObj){
      frameObj.getAssignedFigures().each(function(figureIndex, figureObj){
        if (figureObj instanceof draw2d.Connection) return;
        minHeight = Math.max(minHeight, figureObj.getBoundingBox().getBottom() - sequenceObj.getAbsoluteY() + sequenceObj.padding + 10);
      });
    });
    return minHeight;
  },

  /*
   *  Frames are resized after jailhouse updates its region policy, "resize" event is fired before that and frames
   *  were clamped into old sequence bounds.
   */
  setDimension: function(w, h){
    this._super(w, h);
    this.updateFrames();
    return this;
  },

  bringsAllFramesToFront: function(){
    this.frames.each(function(frameIndex, frameObj){
      frameObj.toFront();
      frameObj.getAssignedFigures().each(function(figureIndex, figureObj){
        try{ figureObj.toFront(); }catch(e){}
      });
      try{ frameObj.bringsAllTunnelsToFront(); }catch(e){}
    });
  },

  toFront: function(figure){
    this._super(figure);
    if (this.frames && this.isVisible() === true) this.bringsAllFramesToFront();
  },

  updateNode: function(){
    this.bringsAllFramesToFront();
  },

  /**
   * @method restoreFramesAfterLoad
   * @description After schematic is loaded sequence has assigned just frames, they are collected and ordered by x coordinate.
   */
  restoreFramesAfterLoad: function(){
    let framesList = new draw2d.util.ArrayList();
    this.getAssignedFigures().each(function(figureIndex, figureObj){
      if (typeof figureObj.isSequenceFrame === "function" && figureObj.isSequenceFrame() === true) framesList.push(figureObj);
    });
    framesList.sort(function(a, b){ return a.getAbsoluteX() - b.getAbsoluteX(); });
    this.frames = framesList;
    this.frames.each(function(frameIndex, frameObj){ frameObj.setDraggable(false); frameObj.setSelectable(false); });
  },

  /*
   *  Node dropped on sequence padding (not on frame) is placed into nearest frame.
   */
  onCatch: function(droppedFigure, x, y, shiftKey, ctrlKey){
    if (typeof droppedFigure.isTunnel === "function" && droppedFigure.isTunnel() === true) return;
    if (typeof droppedFigure.isSequenceFrame === "function" && droppedFigure.isSequenceFrame() === true){
      this._super(droppedFigure, x, y, shiftKey, ctrlKey);
      return;
    }
    let frameIndex = this.getFrameIndexAt(x);
    if (frameIndex > -1){
      this.frames.get(frameIndex).onCatch(droppedFigure, x, y, shiftKey, ctrlKey);
    }
  },

  /**
   * @description Sequence has no tunnels, visible structures are its frames and structures inside them.
   */
  getVisibleLoopAndMultilayered: function(){
    let loopAndMultilayeredList = new draw2d.util.ArrayList();
    this.frames.each(function(frameIndex, frameObj){
      loopAndMultilayeredList.addAll(frameObj.getVisibleLoopAndMultilayered());
    });
    return loopAndMultilayeredList;
  },

  getActiveLayer: function(){
    return this.frames.getSize() > 0 ? this.frames.first() : this;
  },

  /**
   * @method isFigureInside
   * @param {draw2d.Figure} figureObj - node, tunnel or port parent
   * @returns {boolean} true if figure is placed inside this sequence (inside any frame, also nested structures), tunnels of frames are inside
   */
  isFigureInside: function(figureObj){
    let currentObj = figureObj;
    while (currentObj){
      if (currentObj === this) return true;
      if (currentObj.getParent && currentObj.getParent() !== null) currentObj = currentObj.getParent();
      else currentObj = currentObj.getComposite ? currentObj.getComposite() : null;
    }
    return false;
  },

  /**
   * @method getOuterLeftTunnels
   * @returns {draw2d.util.ArrayList} left tunnels of frames fed from outside of sequence
   */
  getOuterLeftTunnels: function(){
    let sequenceObj = this;
    let tunnelsList = new draw2d.util.ArrayList();
    this.frames.each(function(frameIndex, frameObj){
      frameObj.getChildren().each(function(childIndex, childObj){
        if (childObj.NAME.toLowerCase().search("lefttunnel") == -1) return;
        let isFromOutside = false;
        childObj.getInputPort(0).getConnections().each(function(connIndex, connObj){
          if (!sequenceObj.isFigureInside(connObj.getSource().getParent())) isFromOutside = true;
        });
        if (isFromOutside) tunnelsList.push(childObj);
      });
    });
    return tunnelsList;
  },

  /**
   * @description Input ports of sequence are input ports of frame left tunnels fed from outside, containers (loop, layer) use them
   * to declare wires going into sequence.
   */
  getInputPorts: function(){
    let portsList = new draw2d.util.ArrayList();
    if (!this.frames) return portsList;
    this.getOuterLeftTunnels().each(function(tunnelIndex, tunnelObj){
      portsList.push(tunnelObj.getInputPort(0));
    });
    return portsList;
  },

  getOutputPorts: function(){
    return new draw2d.util.ArrayList();
  },

  getPort: function(name){
    let foundPort = null;
    this.frames.each(function(frameIndex, frameObj){
      if (foundPort === null && frameObj.getPort(name)) foundPort = frameObj.getPort(name);
    });
    return foundPort;
  },

  /**
   * @method getWiresBetweenFrames
   * @returns {draw2d.util.ArrayList} wires going from right tunnel of one frame into left tunnel of other frame of this sequence
   */
  getWiresBetweenFrames: function(){
    let sequenceObj = this;
    let wiresList = new draw2d.util.ArrayList();
    this.frames.each(function(frameIndex, frameObj){
      frameObj.getChildren().each(function(childIndex, childObj){
        if (childObj.NAME.toLowerCase().search("righttunnel") == -1) return;
        childObj.getOutputPort(0).getConnections().each(function(connIndex, connObj){
          if (sequenceObj.isFigureInside(connObj.getTarget().getParent()) && !wiresList.contains(connObj)) wiresList.push(connObj);
        });
      });
    });
    return wiresList;
  },

  /**
   * @method getFrameOfFigure
   * @returns {number} index of frame of this sequence where figure (node, tunnel) is placed, -1 if it's not inside this sequence
   */
  getFrameOfFigure: function(figureObj){
    let foundIndex = -1;
    this.frames.each(function(frameIndex, frameObj){
      if (foundIndex > -1) return;
      let currentObj = figureObj;
      while (currentObj){
        if (currentObj === frameObj){ foundIndex = frameIndex; return; }
        if (currentObj.getParent && currentObj.getParent() !== null) currentObj = currentObj.getParent();
        else currentObj = currentObj.getComposite ? currentObj.getComposite() : null;
      }
    });
    return foundIndex;
  },

  /**
   * @method reportBackwardWires
   * @description Data can go only into next frames (frame runs after previous frame finished), wire going into same or
   * previous frame is error. Error is put into translator error list (shown in schematic errors) and returned as code comment.
   * @param {Object} translatorObj
   * @param {string} commentStart - "//" for C++, "#" for python
   * @returns {string} comment lines with errors
   */
  reportBackwardWires: function(translatorObj, commentStart){
    let sequenceObj = this;
    let commentCode = "";
    this.getWiresBetweenFrames().each(function(wireIndex, wireObj){
      let sourceFrame = sequenceObj.getFrameOfFigure(wireObj.getSource().getParent());
      let targetFrame = sequenceObj.getFrameOfFigure(wireObj.getTarget().getParent());
      if (sourceFrame < targetFrame) return;
      let message = `wire goes from sequence frame ${sourceFrame} back into frame ${targetFrame}, data can go only into next frames`;
      commentCode += `${commentStart} ERROR: ${message}\n`;
      console.warn(`${sequenceObj.NAME} ${sequenceObj.getId()}: ${message}`);
      let errorList = null;
      if (translatorObj !== null && translatorObj.translateToCppCodeErrorList) errorList = translatorObj.translateToCppCodeErrorList;
      if (translatorObj !== null && translatorObj.translateToPythonCodeErrorList) errorList = translatorObj.translateToPythonCodeErrorList;
      if (errorList !== null){
        errorList.add({
          canvasOwnerName: '',
          figureName: wireObj.NAME,
          figureId: wireObj.getId(),
          type: GraphLang.Utils.ErrorList.SEQUENCE_WIRE_BACKWARD || "SEQUENCE_WIRE_BACKWARD",
          message: message
        });
      }
    });
    return commentCode;
  },

  /*
   *  SET EXECUTION ORDER BY FRAMES LEFT TUNNELS FED FROM OUTSIDE
   */
  setExecutionOrderByTunnels: function(canvas){
    let highestOrder = -1;
    this.frames.each(function(frameIndex, frameObj){
      frameObj.setExecutionOrderByTunnels(canvas);
    });
    this.getOuterLeftTunnels().each(function(tunnelIndex, tunnelObj){
      let portObj = tunnelObj.getInputPort(0);
      if (portObj.getUserData() && portObj.getUserData().executionOrder > highestOrder) highestOrder = portObj.getUserData().executionOrder;
      if (tunnelObj.getUserData() && tunnelObj.getUserData().executionOrder > highestOrder) highestOrder = tunnelObj.getUserData().executionOrder;
    });

    if (highestOrder == -1){
      let ownerObj = GraphLang.Utils.getNodeLoopOwner(canvas, this);
      let ownerOrder = ownerObj !== null && ownerObj.getUserData() ? ownerObj.getUserData().executionOrder : undefined;
      this.getUserData().executionOrder = (ownerOrder !== undefined && ownerOrder > 0) ? ownerOrder : 1;
    }else{
      this.getUserData().executionOrder = highestOrder + 1;
    }
    this.getUserData().wasTranslatedToCppCode = false;
  },

  getSubNodesWithDiagramInside: function(alreadyTraversedBlocksArray = new draw2d.util.ArrayList()){
    let subnodesWithDiagramInside = new draw2d.util.ArrayList();
    this.frames.each(function(frameIndex, frameObj){
      subnodesWithDiagramInside.addAll(frameObj.getSubNodesWithDiagramInside(alreadyTraversedBlocksArray));
    });
    return subnodesWithDiagramInside;
  },

  getPersistentAttributes : function()
  {
      var memento = this._super();
      memento.labels = [];      //top label is recreated in init()
      return memento;
  },

  setPersistentAttributes : function(memento)
  {
      memento.labels = [];
      this._super(memento);   //Loop2 removes all children, top label is added again
      this.addTopLabel();
      this.userData.isLoop = false;
      this.userData.isSequence = true;
  },

  symbolPicture: " data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKIAAABJCAIAAAAxE2oNAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAAEnQAABJ0Ad5mH3gAAAIbSURBVHhe7dw/iiJBGIfhnkU8g15CofUOBmpiqqaeQAxE/JOKJzAUDEz1GiJo5AVEw4lNdgv7o3FYcJwetrbH3/skdlUH1fRLUzNJvV2v1wCv7pf94qWRWQKZJZBZApklkFkCmSV8/n/z+Xy2K6RePp+3q48+z9xoNCj9I1Sr1cFgYIOPnsrcbreLxaKNkUqLxSKTyXw3c6VSsTFSaTqdPsjMn2ASyCyBzBKS7M1uGzgcDjbwq1Ao9Ho9d9FqtaIZ/6K3cblcut2uTXk3m81yuZwNbh7vzQkzZ7PZMAxt7Mtut3NPG2fudDrRvE/z+TzO3Gw2R6OR3fBoMpksl8svZQ7ci3usVqutVqv3O/1+fzwe//bOLeqWjp7BPdV6vbYbHsVv43g8lkql0+lkN3xxK7p13erRe4i5NzMcDq3ZX9ibJZBZApklkFkCmSWQWQKZJZBZApklkFkCmSWQWQKZJZBZApklkFkCmSWQWQKZJZBZApklkFkCmSWQWQKZJZBZApklkFkCmSWQWQKZJZBZApklkFkCmSWQWQKZJZBZApklkFkCmSWQWQKZJZBZQvJzwWzgl3va+FywcrkcTfq03W7vzwWr1+t2w6PNZvPVc8ESfs23w6b+A1v+dtyfTfnl1rUnCAIX22b9uv/knsRByy/in3zN+FnILIHMEp7dm22AtNrv9989aNmukG5hGCbPjBfA3iyBzBLILIHMEsgsgcwSyCyBzAKC4A8pibp/CtfSDgAAAABJRU5ErkJggg==",

  /*****************************************************************************************************************************************************
   *    TRANSLATE TO C/C++ functions
   *****************************************************************************************************************************************************/

  getBreakpointList: function(){
      return this.translateToCppCodeBreakpointList;
  },

  getWatchList: function(){
      return this.translateToCppCodeWatchList;
  },

  /**
   * @description Wires between frames are declared at sequence level, then frames are generated from left to right, each frame is C++ block.
   */
  translateToCppCode: function(funcParams = {}){
    let sequenceObj = this;
    let codeLinesOffset = Object.hasOwn(funcParams, "codeLinesOffset") ? funcParams.codeLinesOffset : 0;
    let lineNumberToFind = Object.hasOwn(funcParams, "lineNumberToFind") ? funcParams.lineNumberToFind : null;
    let translatorObj = Object.hasOwn(funcParams, "translatorObj") ? funcParams.translatorObj : null;

    this.getUserData().wasTranslatedToCppCode = true;
    this.translateToCppCodeImportArray.clear();
    this.translateToCppCodeBreakpointList.clear();
    this.translateToCppCodeWatchList.clear();

    let cCode = "";
    cCode += "/* BEGIN SEQUENCE */\n";
    cCode += this.reportBackwardWires(translatorObj, "//");

    //wires between frames
    this.getWiresBetweenFrames().each(function(wireIndex, wireObj){
      let sourceTunnel = wireObj.getSource().getParent();
      let datatypeStr = sourceTunnel.getDatatype ? sourceTunnel.getDatatype() : undefined;
      if (!datatypeStr) datatypeStr = "undefined";
      cCode += datatypeStr + " " + wireObj.getVariableName() + ";\n";
      if (translatorObj !== null){
        translatorObj.translateToCppCodeAdditionalId.add(wireObj.getId());
        translatorObj.translateToCppCodeAdditionalIdNoHyphen.add(wireObj.getId().replaceAll('-', ''));
      }
    });

    this.frames.each(function(frameIndex, frameObj){
      if (translatorObj !== null){
        translatorObj.translateToCppCodeAdditionalId.add(frameObj.getId());
        translatorObj.translateToCppCodeAdditionalIdNoHyphen.add(frameObj.getId().replaceAll('-', ''));
      }
      let lineCountBefore = GraphLang.Utils.getLineCount(cCode);
      cCode += frameObj.translateToCppCode({
        ...funcParams,
        nodeId: frameObj.getId(),
        codeLinesOffset: codeLinesOffset + lineCountBefore,
        lineNumberToFind: lineNumberToFind !== null ? lineNumberToFind - lineCountBefore : null
      });
      cCode += frameObj.translateToCppCodePost(funcParams);

      frameObj.translateToCppCodeImportArray.each(function(i, strObj){ sequenceObj.translateToCppCodeImportArray.push(strObj); });
      frameObj.getBreakpointList().each(function(i, bpObj){ sequenceObj.translateToCppCodeBreakpointList.add(bpObj); });
      frameObj.getWatchList().each(function(i, watchObj){ sequenceObj.translateToCppCodeWatchList.add(watchObj); });
    });

    cCode += "/* END SEQUENCE */\n";
    return cCode;
  },

  translateToCppCodePost: function(funcParams = {}){
    return "";
  },

  /*****************************************************************************************************************************************************
   *    TRANSLATE TO Python functions
   *****************************************************************************************************************************************************/

  translateToPythonCode: function(funcParams = {}){
    let sequenceObj = this;
    let codeLinesOffset = Object.hasOwn(funcParams, "codeLinesOffset") ? funcParams.codeLinesOffset : 0;
    let translatorObj = Object.hasOwn(funcParams, "translatorObj") ? funcParams.translatorObj : null;

    this.getUserData().wasTranslatedToPythonCode = true;
    this.initPythonTranslateBuffers();

    let pythonCode = "# BEGIN SEQUENCE\n";
    pythonCode += this.reportBackwardWires(translatorObj, "#");
    this.getWiresBetweenFrames().each(function(wireIndex, wireObj){
      if (translatorObj !== null && translatorObj.getWireDeclarationPythonCode){
        pythonCode += translatorObj.getWireDeclarationPythonCode(wireObj);
      }else{
        pythonCode += wireObj.getVariableName() + " = None\n";
      }
      if (translatorObj !== null && translatorObj.addAdditionalId) translatorObj.addAdditionalId(wireObj.getId());
    });

    this.frames.each(function(frameIndex, frameObj){
      if (translatorObj !== null && translatorObj.addAdditionalId) translatorObj.addAdditionalId(frameObj.getId());
      pythonCode += frameObj.translateToPythonCode({
        ...funcParams,
        codeLinesOffset: codeLinesOffset + GraphLang.Utils.getLineCount(pythonCode)
      });
      pythonCode += frameObj.translateToPythonCodePost(funcParams);
      frameObj.getPythonBreakpointList().each(function(i, bpObj){ sequenceObj.getPythonBreakpointList().add(bpObj); });
      frameObj.getPythonWatchList().each(function(i, watchObj){ sequenceObj.getPythonWatchList().add(watchObj); });
    });

    pythonCode += "# END SEQUENCE\n";
    return pythonCode;
  },

  translateToPythonCodePost: function(funcParams = {}){
    return "";
  }

});
