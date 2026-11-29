/**
 *  @class GraphLang.Shapes.Basic.Loop.Multilayered
 *  @author Ing. Lubomir Jagos
 *  @description Base class for multilayered structures, they are also loops, but there
 *  are many loops hidden inside, and they share common boundary which is just one.
 *  So Inside should be multiple sheetes without boundaries than there wouldn't be
 *  detected tunnels on their borders and just one tunnels for common loop would be
 *  generated.
 *  Jailhouse is NOT PART OF LOOP, becasue loops has tunnels when wires enter them.
 *  Jailhouse is just layer and part of some object, now Multilayered node which provides
 *  tunnels to enter these layers.
 */
GraphLang.Shapes.Basic.Jailhouse = draw2d.shape.composite.Jailhouse.extend({
  NAME: "GraphLang.Shapes.Basic.Jailhouse",

  init: function(attr, setter, getter) {
    this._super($.extend({}, attr), setter, getter);
    this.userData = {};
    this._autoResizeDisabled = false;
    this._allowResize = false;
  },

  /**
   * @method getOwner
   * @returns {draw2d.Figure|null} multilayered structure which owns this layer, it owns also tunnels
   */
  getOwner: function(){
    if (this.getComposite && this.getComposite() !== null) return this.getComposite();
    if (this.userData && this.userData.owner && this.getCanvas()) return this.getCanvas().getFigure(this.userData.owner);
    return null;
  },

  /**
   * @method isFigureInsideLayer
   * @param {draw2d.Figure} figureObj - node, tunnel, port parent
   * @returns {boolean} true if figure is placed on this layer, also inside nested structures (loops, sequences, nested layers)
   */
  isFigureInsideLayer: function(figureObj){
    let currentObj = figureObj;
    while (currentObj){
      if (currentObj === this) return true;
      if (currentObj.getParent && currentObj.getParent() !== null) currentObj = currentObj.getParent();
      else currentObj = currentObj.getComposite ? currentObj.getComposite() : null;
    }
    return false;
  },

  /*
   *  Layer uses same translation helpers as loops (lists for breakpoints, watches, imports, translation of assigned figures).
   */
  initTranslateBuffers: function(){
    if (!this.translateToCppCodeImportArray) this.translateToCppCodeImportArray = new draw2d.util.ArrayList();
    if (!this.translateToCppCodeBreakpointList) this.translateToCppCodeBreakpointList = new draw2d.util.ArrayList();
    if (!this.translateToCppCodeWatchList) this.translateToCppCodeWatchList = new draw2d.util.ArrayList();
    this.translateToCppCodeImportArray.clear();
    this.translateToCppCodeBreakpointList.clear();
    this.translateToCppCodeWatchList.clear();
  },
  sortAssignedFiguresByExecutionOrderPermanently: function(){
    return GraphLang.Shapes.Basic.Loop2.prototype.sortAssignedFiguresByExecutionOrderPermanently.call(this);
  },
  getBreakpointList: function(){
    if (!this.translateToCppCodeBreakpointList) this.translateToCppCodeBreakpointList = new draw2d.util.ArrayList();
    return this.translateToCppCodeBreakpointList;
  },
  getWatchList: function(){
    if (!this.translateToCppCodeWatchList) this.translateToCppCodeWatchList = new draw2d.util.ArrayList();
    return this.translateToCppCodeWatchList;
  },
  translateToPythonCodeImport: function(){
    return GraphLang.Shapes.Basic.Loop2.prototype.translateToPythonCodeImport.call(this);
  },
  getPythonBreakpointList: function(){
    return GraphLang.Shapes.Basic.Loop2.prototype.getPythonBreakpointList.call(this);
  },
  getPythonWatchList: function(){
    return GraphLang.Shapes.Basic.Loop2.prototype.getPythonWatchList.call(this);
  },
  initPythonTranslateBuffers: function(){
    return GraphLang.Shapes.Basic.Loop2.prototype.initPythonTranslateBuffers.call(this);
  },

  /**
   * @method getLayerWiresToDeclare
   * @description Wires which are declared inside layer:
   *    - wires going into input ports of nodes on this layer (also wires from owner left tunnels)
   *    - wires going into structures on this layer (left tunnels of loop, sequence frames fed from layer, selector, iteration count)
   *    - wires from this layer going into RIGHT tunnel of owner structure
   * @returns {draw2d.util.ArrayList}
   */
  getLayerWiresToDeclare: function(){
    let layerObj = this;
    let ownerObj = this.getOwner();
    let allConnections = new draw2d.util.ArrayList();
    let addConnections = (connections) => connections.each(function(i, connObj){ if (!allConnections.contains(connObj)) allConnections.add(connObj); });

    this.getAssignedFigures().each(function(figureIndex, figureObj){
      if (figureObj instanceof draw2d.Connection || !figureObj.getPorts) return;
      let isStructure = typeof figureObj.getActiveLayer === "function";
      if (!isStructure){
        figureObj.getInputPorts().each(function(portIndex, portObj){ if (portObj) addConnections(portObj.getConnections()); });
        return;
      }

      //structure: its left tunnels and own ports wired from outside
      figureObj.getChildren().each(function(childIndex, childObj){
        if (childObj.NAME.toLowerCase().search('lefttunnel') > -1) addConnections(childObj.getInputPort(0).getConnections());
      });
      GraphLang.Utils.getLoopOuterOwnPorts(figureObj).forEach(function(portObj){ addConnections(portObj.getConnections()); });
      if (typeof figureObj.isSequence === "function" && figureObj.isSequence() === true){
        figureObj.getInputPorts().each(function(portIndex, portObj){ addConnections(portObj.getConnections()); });
      }
    });

    //wires from this layer into right tunnels of owner
    if (ownerObj){
      ownerObj.getChildren().each(function(childIndex, childObj){
        if (childObj.NAME.toLowerCase().search('righttunnel') == -1) return;
        childObj.getInputPort(0).getConnections().each(function(connIndex, connObj){
          if (layerObj.isFigureInsideLayer(connObj.getSource().getParent()) && !allConnections.contains(connObj)) allConnections.add(connObj);
        });
      });
    }
    return allConnections;
  },

  /**
   * @description Datatype of wire for declaration, tunnel source asks tunnel (its datatype is from wire going into it).
   */
  getWireDatatype: function(connectionObj){
    let datatypeStr = "";
    try{
      let sourceParent = connectionObj.getSource().getParent();
      if (sourceParent && sourceParent.NAME.toLowerCase().search('tunnel') > -1 && sourceParent.getDatatype && sourceParent.getDatatype()){
        datatypeStr = sourceParent.getDatatype();
      }else if (connectionObj.getSource().getDatatype){
        datatypeStr = connectionObj.getSource().getDatatype();
      }
    }catch(e){}
    if (!datatypeStr && connectionObj.getSource().userData) datatypeStr = connectionObj.getSource().userData.datatype;
    if (!datatypeStr) datatypeStr = "undefined";
    return datatypeStr;
  },

  /**
   * @returns {Array} [{wire, tunnel}] wires from owner LEFT tunnels going into this layer
   */
  getLeftTunnelsWiresIntoLayer: function(){
    let layerObj = this;
    let result = [];
    let ownerObj = this.getOwner();
    if (!ownerObj) return result;
    ownerObj.getChildren().each(function(childIndex, childObj){
      if (childObj.NAME.toLowerCase().search('lefttunnel') == -1) return;
      childObj.getOutputPort(0).getConnections().each(function(connIndex, connObj){
        if (layerObj.isFigureInsideLayer(connObj.getTarget().getParent())) result.push({wire: connObj, tunnel: childObj});
      });
    });
    return result;
  },

  /**
   * @returns {Array} [{outputWire, inputWire}] assignments to wires going out of owner RIGHT tunnels whose value is computed on this layer
   */
  getRightTunnelsAssignments: function(){
    let layerObj = this;
    let result = [];
    let ownerObj = this.getOwner();
    if (!ownerObj) return result;
    ownerObj.getChildren().each(function(childIndex, childObj){
      if (childObj.NAME.toLowerCase().search('righttunnel') == -1) return;
      childObj.getInputPort(0).getConnections().each(function(connIndex, connObj){
        if (!layerObj.isFigureInsideLayer(connObj.getSource().getParent())) return;
        childObj.getOutputPort(0).getConnections().each(function(outIndex, outputWireObj){
          result.push({outputWire: outputWireObj, inputWire: connObj});
        });
      });
    });
    return result;
  },

  /*
   *  Layer has own translate function, layer has no tunnels, they are owned by parent multilayered structure, wires from tunnels
   *  are assigned at layer start and wires into right tunnels are copied to wires outside structure at layer end.
   *  Returned code is NOT INDENTED, owner indents it.
   */
  translateToCppCode: function(funcParams = {}){
    let layerObj = this;
    let translatorObj = Object.hasOwn(funcParams, "translatorObj") ? funcParams.translatorObj : null;

    this.initTranslateBuffers();
    let cCode = "";

    //1st declare wires inside layer
    this.getLayerWiresToDeclare().each(function(connectionIndex, connectionObj){
      cCode += layerObj.getWireDatatype(connectionObj) + " " + connectionObj.getVariableName() + ";\n";
      if (translatorObj !== null){
        translatorObj.translateToCppCodeAdditionalId.add(connectionObj.getId());
        translatorObj.translateToCppCodeAdditionalIdNoHyphen.add(connectionObj.getId().replaceAll('-', ''));
      }
    });

    //2nd wires going from tunnels to figures inside layer get value from tunnel
    this.getLeftTunnelsWiresIntoLayer().forEach(function(item){
      cCode += item.wire.getVariableName() + " = " + item.tunnel.getVariableName() + ";\n";
    });

    //3rd translate figures inside layer
    cCode += GraphLang.Shapes.Basic.Loop2.prototype.translateAssignedFiguresToCppCode.call(this, funcParams, GraphLang.Utils.getLineCount(cCode));

    //4th translate wires going OUTSIDE FIGURE THROUGH TUNNELS
    cCode += '/* RIGHT TUNNELS output assignment */' + "\n";
    this.getRightTunnelsAssignments().forEach(function(item){
      cCode += item.outputWire.getVariableName() + " = " + item.inputWire.getVariableName() + ";\n";
    });
    cCode += '/* END RIGHT TUNNELS output assignment */' + "\n";

    return cCode;
  },

  /*
   *  Python version of translateToCppCode(), code is NOT INDENTED, owner indents it.
   */
  translateToPythonCode: function(funcParams = {}){
    let translatorObj = Object.hasOwn(funcParams, "translatorObj") ? funcParams.translatorObj : null;
    this.initPythonTranslateBuffers();

    let pythonCode = "";
    if (translatorObj !== null && translatorObj.addAdditionalId){
      this.getAssignedFigures().each(function(figureIndex, figureObj){ translatorObj.addAdditionalId(figureObj.getId()); });
    }
    this.getLayerWiresToDeclare().each(function(connectionIndex, connectionObj){
      if (translatorObj !== null && translatorObj.getWireDeclarationPythonCode) pythonCode += translatorObj.getWireDeclarationPythonCode(connectionObj);
      else pythonCode += connectionObj.getVariableName() + " = None\n";
      if (translatorObj !== null && translatorObj.addAdditionalId) translatorObj.addAdditionalId(connectionObj.getId());
    });

    this.getLeftTunnelsWiresIntoLayer().forEach(function(item){
      pythonCode += item.wire.getVariableName() + " = " + item.tunnel.getVariableName() + "\n";
    });

    pythonCode += GraphLang.Shapes.Basic.Loop2.prototype.translateAssignedFiguresToPythonCode.call(this, funcParams, GraphLang.Utils.getLineCount(pythonCode));

    this.getRightTunnelsAssignments().forEach(function(item){
      pythonCode += item.outputWire.getVariableName() + " = " + item.inputWire.getVariableName() + "\n";
    });

    return pythonCode;
  },

  /*
   *    This event is called when figure is dropped on layer.
   */
  onCatch(droppedFigure, x, y, shiftKey, ctrlKey){
    //run super() or continue just in case there is not dropped tunnel inside layer, tunnel is possible to move
    if ((typeof droppedFigure.isTunnel === "function" && droppedFigure.isTunnel() === true) === false){

      this._super(droppedFigure, x, y, shiftKey, ctrlKey);

      /*
       *  No tunnels are generated when figure changes layer. Wires which would leave the new layer are
       *  deleted after drop in JailhouseAwareSelectionPolicy.onMouseUp() -> GraphLang.Utils.removeWiresLeavingContainer()
       */

      try{
        droppedFigure.bringsAllTunnelsToFront()
        console.log(`--> ${droppedFigure.NAME} > ${droppedFigure.getId()} > onCatch() > bringsAllTunnelsToFront()`);
      }catch(e){}


    }
  },

  /*
   *    This event is called when figure is dragged out of layer.
   */
  onDragLeave: function(draggedFigure){
    let self = this;

    var previousComposite = draggedFigure.getComposite();
    if (previousComposite){
      // unassign from composite first
      previousComposite.unassignFigure(draggedFigure);

      // NO tunnel detection here, this is called also in middle of dragging, wires leaving new container
      // are deleted after drop in JailhouseAwareSelectionPolicy.onMouseUp()

      // bring moved figure to front so it stays visible after leaving
      try{ draggedFigure.toFront(); }catch(e){}

      // ensure tunnels of the composite are displayed above its children
      try{ previousComposite.bringsAllTunnelsToFront(); }catch(e){}
    }
  },

  // block only auto-resize; owner-driven resize goes through _allowResize
  setDimension: function(w, h) {
    if (this._autoResizeDisabled && !this._allowResize) return this;
    return this._super(w, h);
  },
  setBoundingBox: function(r) {
    if (this._autoResizeDisabled && !this._allowResize) return this;
    return this._super(r);
  },

  setPersistentAttributes: function(memento) {
    this._super(memento);

    // sync internal constraint region with the loaded bounds, BEFORE locking
    this._allowResize = true;
    try { this.setDimension(this.getWidth(), this.getHeight()); }
    finally { this._allowResize = false; }

    const ud = this.getUserData();
    this._autoResizeDisabled = !!(ud && ud.enableAutoresize === false);
  },

  assignFigure: function(figure) {
    const ownerId = this.userData && this.userData.owner;
    const isOwner  = ownerId && figure.getId && figure.getId() === ownerId;
    const isLayer  = figure.NAME && figure.NAME.indexOf("Jailhouse") > -1;
    if (isOwner || isLayer || figure === this) {
      console.warn("Jailhouse.assignFigure refused:", figure.NAME, figure.getId(), "->", this.getId());
      console.trace();
      return;
    }
    return this._super(figure);
  },

});
