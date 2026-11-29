GraphLang.Shapes.Basic.Loop2.WhileLayer = GraphLang.Shapes.Basic.Loop2.extend({
  NAME: "GraphLang.Shapes.Basic.Loop2.WhileLayer",

  init:function(attr, setter, getter)
  {
    this._super( $.extend({
        stroke: 3
    },attr), setter, getter);

    let port;

    // Port
    port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(99, 90));
    port.setConnectionDirection(3);
    port.setBackgroundColor("#FF0000");
    port.setName("stopTerminal");
    port.setMaxFanOut(20);
    port.userData = {};
    port.userData.datatype = "bool";

    this.stopTerminal = port;

    // Don't reassign userData as it's already initialized in parent Loop2.init()
    // Just add the additional properties needed for ForLoop
    this.userData.isLoop = true;

    this.persistPorts=false;  /*??what's this??*/

    //add top text to hold and move loop
    this.add(
      new draw2d.shape.basic.Label({text: "WhileLoop"}),
      new draw2d.layout.locator.TopLocator(this)
    );
  },

  /**
   * @method getPersistentAttributes
   * @description Return an objects with all important attributes for XML or JSON serialization.
   * This is used when file IS SAVED.
   *
   * @returns {Object}
   */
  getPersistentAttributes : function()
  {
      var memento = this._super();

      // add all decorations to the memento
      //
      memento.labels = [];                                        //custom labels save, here will be tunnles and label for switch layers saved
      memento.ports = [];                                         //custom ports save

      this.children.each(function(i,e){
          var labelJSON = e.figure.getPersistentAttributes();
          labelJSON.locator=e.locator.NAME;
          labelJSON.locatorX=e.locator.x;                         //STORE INFORMATION ABOUT TUNNEL POSITION X
          labelJSON.locatorY=e.locator.y;                         //STORE INFORMATION ABOUT TUNNEL POSITION Y

          memento.labels.push(labelJSON);
      });

      return memento;
  },

  /**
   * @method setPersistentAttributes
   * @descritpiton Read all attributes from the serialized properties and transfer them into the shape.
   * This is used when file is LOADED.
   *
   * @param {Object} memento
   */
  setPersistentAttributes : function(memento)
  {
      mementoPorts = memento.ports;   //taking ports out, because there is creation of them in parent and I want to create them in my way
      mementoLabels = memento.labels; //taking labels away

      memento.ports = [];
      memento.labels = [];
      this._super(memento);           //CALLING PARENT METHOD, these will recreate this showSelectedObjExecutionOrder

      //backward compatibility to set value even when is not saved in userData
      this.setIsLoop(true);

      // remove all decorations created in the constructor of this element
      this.resetChildren();

      // and add all children of the JSON document.
      $.each(mementoLabels, $.proxy(function(i,json){

          //FOR TUNNELS THERE IS NEEDED FOR THEIR RESTORE ALSO READ LOCATORS POSITION which is stored in previous function getPers...
          curDatatype = json.type;


          /*
           *  HERE IS REALLY IMPORTANT TO SET SAME ID TO TUNNEL AS IT WAS SAVED, it then creates ports for that tunnel with same id as from file and wires can be connected to that
           */
          var figure =  eval("new "+json.type+"({id: '" + json.id + "'})"); // create the figure stored in the JSON, SET SAME ID AS SAVED IN FILE, THIS IS IMPORTANT!!! (for tunnels, look at its init() function)
          figure.attr(json);

          let locator;
          if (json.locator && json.locator.toLowerCase().search("toplocator") > -1){
              locator = new draw2d.layout.locator.TopLocator(this);      // needs the parent, like in init()
          }else if (json.locatorX != undefined && json.locatorY != undefined){
              locator = eval("new " + json.locator + "(" + json.locatorX + "," + json.locatorY + ")");
          }else{
              locator = new draw2d.layout.locator.XYAbsPortLocator(json.x, json.y);
          }

          this.add(figure, locator);                                                                    // add the new figure as child to this figure
      },this));
      
	//rerecreate stop terminal
	port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(99, 90));
	port.setConnectionDirection(3);
	port.setBackgroundColor("#FF0000");
	port.setName("stopTerminal");
	port.setMaxFanOut(20);
	port.userData = {};
	port.userData.datatype = "bool";
  },
    
  getPort: function(name){
    if (name.indexOf('stopTerminal') > -1){
      return this.getInputPort(name);
    }else{
      port = this._super(name); //THIS IS NOT RUNNING, TESTED
      return port;
    }
  },

  /*
   *    This event is called when figure is dropped on layer.
   */
  onCatch(droppedFigure, x, y, shiftKey, ctrlKey){
      //run super() or continue just in case there is not dropped tunnel inside layer, tunnel is possible to move
      if (droppedFigure.NAME.toLowerCase().search('tunnel') == -1){
          this._super(droppedFigure, x, y, shiftKey, ctrlKey);
          //no tunnels generated, wires leaving loop are deleted in JailhouseAwareSelectionPolicy.onMouseUp()
      }
  },

  /*
   *    This event is called when figure is dragged out of layer.
   */
  onDragLeave: function(draggedFigure){
        var previousComposite = draggedFigure.getComposite();
        if (previousComposite){
            previousComposite.unassignFigure(draggedFigure);
            //no tunnel detection, called also in middle of dragging, see JailhouseAwareSelectionPolicy.onMouseUp()

            try{ draggedFigure.toFront(); }catch(e){}
            try{ previousComposite.bringsAllTunnelsToFront(); }catch(e){}
        }
  },

  /*
   *  Modified function to provide input port to add also stop terminal
   */
  getInputPorts: function(){
      let inputPortsList = this._super();
      inputPortsList.add(this.stopTerminal);
      return inputPortsList;
  },

  symbolPicture: " data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFkAAABUCAIAAABm9wwmAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAAEnQAABJ0Ad5mH3gAAAJrSURBVHhe7dw/aBphHMZxW86huWpIMlSF0EDWZGoX61QKtcVJt0IzmYKboUsXN8FSJ6d2sEqIiKTdnATBLZRASEEslLYujX8okuCg5BRieugbnir+K81yb5/PcN7vvZu+cC+3nDe63a6J+m6KX2KLP7EFsAWwBbAFsAWwBcx+16rX64lEQgzGFAqFxNlUc7Xw+Xxut1vMRqMoyjW3SKfTNptNLBlHNBqdvwX3C2ALYAtgC2ALYAtgC2ALYAtgC2ALYAtgC2ALYAtgC2ALYAtgC2ALYAtgC2ALYAtgC2ALYAtgC2ALYAtgC2ALYAtgC2ALYAtgC2ALYAtgC2ALYAtgC2ALYAtgC2ALYAuQtkWz2SwUCuVyuVqtiqVZ5GwRiURcLterYPDHwUEul7u3uZlMJsW1ySRs8WJr69P+/vuzs28nJ0eVyvdaLVithsNhPZC4YwLZWsRisZ/F4sdK5cn5+WDl1uWlv9VKnZ7G4/F8Pj9YHEu2FplU6mWjcefiQsxXHmras3Y7s7sr5nGkalEqlVqa9ljTxDzsUadzdHwshnGkatHpdPSjtdcbjCMsvV67f8MkUrVwOBz68YvZPBhHfDWb7079xFaqFna7/f7Gxp6qinlYZmXlqdcrhnFk2zsDOzsZVX1nsYi5T39mgsvLraWlQCAglsaRrYXT6dTfI14vLnpXV/UiHxYW3litD9bWPq+vv00kLMONRvzF9+xiNoJarZbNZouHh78ajduq+nx72+/3K4oiLk8wbwsxGJDH47nO/zkQZ4al76nibKrZLf4fsu2d/4ItgC2ALYAtgC2ALYAtgC2umEy/AQJRu3dzYW7lAAAAAElFTkSuQmCC",

  /*****************************************************************************************************************************************************
   *    TRANSLATE TO C/C++ functions
   *****************************************************************************************************************************************************/ 
  
  translateToCppCode: function(funcParams = {}){
    let loopObj = this;

    let codeLinesOffset = Object.hasOwn(funcParams, "codeLinesOffset") ? funcParams.codeLinesOffset : 0;
    let compileErrorLines = Object.hasOwn(funcParams, "compileErrorLines") ? funcParams.compileErrorLines : null;
    let breakpointParentId = Object.hasOwn(funcParams, "breakpointParentId") ? funcParams.breakpointParentId : null;

    let translatorObj = Object.hasOwn(funcParams, "translatorObj") ? funcParams.translatorObj : null;
    let lineNumberToFind = Object.hasOwn(funcParams, "lineNumberToFind") ? funcParams.lineNumberToFind : null;
    let nodeName = Object.hasOwn(funcParams, "nodeName") ? funcParams.nodeName : "";

    var cCode = "";
    this.getUserData().wasTranslatedToCppCode = true;
    this.translateToCppCodeImportArray.clear();
    this.translateToCppCodeBreakpointList.clear();
    this.translateToCppCodeWatchList.clear();

    var stopTerminal = this.getInputPort("stopTerminal");
    var wireStop = stopTerminal.getConnections().first();
    if (wireStop != undefined){
      cCode += wireStop.getSource().userData.datatype + " " + wireStop.getVariableName() + ";\n";
    }

    cCode += this.getTunnelsDeclarationCppCode({
        lineNumberToFind: lineNumberToFind !== null ? lineNumberToFind - 1 : null,
        translatorObj: translatorObj
    });

    cCode += this.getWiresInsideLoopDeclarationCppCode({
        lineNumberToFind: lineNumberToFind !== null ? lineNumberToFind - GraphLang.Utils.getLineCount(cCode) : null,
        translatorObj: translatorObj
    });
    cCode += "\n";

    cCode += "do{\n";

    let leftTunnelsWiresAssignementCppCode = this.getLeftTunnelsWiresAssignementCppCode({
        lineNumberToFind: lineNumberToFind !== null ? lineNumberToFind - GraphLang.Utils.getLineCount(cCode) : null,
        translatorObj: translatorObj
    });
    cCode += "\t" + leftTunnelsWiresAssignementCppCode.replaceAll("\n", "\n\t");
    cCode += "\n\t";
    let leftTunnelsWatchLineNumber = GraphLang.Utils.getLineCount(cCode) + codeLinesOffset;    //wires from left tunnels have value from here

    /*
     *  - getAddignedFigures() also returns nodes and wires
     *      - for wires don't do breakpoint check and assignemnet
     */
    this.sortAssignedFiguresByExecutionOrderPermanently();  //sort nodes again, they are sorted in get internal wires, but that is not call all the time

    this.getAssignedFigures().each(function(figIndex, figObj){
        //Getting import statements and libraries, they go directly into translator lists (loop imports are read by translator BEFORE loop is translated,
        //so pushing into loopObj list here was too late and includes of nodes inside while loop were missing), string | Array | ArrayList supported
        let importTargetList = translatorObj !== null ? translatorObj.translateToCppCodeImportArray : loopObj.translateToCppCodeImportArray;
        let pushStrings = (value, targetList) => {
            if (!value || !targetList) return;
            if (typeof value === "string") targetList.push(value);
            else if (Array.isArray(value)) value.forEach((strObj) => { if (typeof strObj === "string") targetList.push(strObj); });
            else if (value.each) value.each((strIndex, strObj) => { if (typeof strObj === "string") targetList.push(strObj); });
        };
        if (figObj.translateToCppCodeImport) pushStrings(figObj.translateToCppCodeImport(), importTargetList);
        if (figObj.translateToCppCodeLibraries && translatorObj !== null) pushStrings(figObj.translateToCppCodeLibraries(), translatorObj.translateToCppCodeLibrariesList);

      //Getting clusters and objects type definitions
      if (figObj.translateToCppCodeDeclaration && figObj.NAME.toLowerCase().search("feedbacknode") == -1) cCode += figObj.translateToCppCodeDeclaration().replaceAll("\n", "\n\t") ;




      //TODO: Add this also to FOR LOOP!!!
      /*
       *    Getting TYPE DEFINITION, ie. for clusters
       *      typeDefinitionUsedList   - stores already translated type definition nodes ie. cluster used in project
       *      typeDefinitionNeededList - stores typedefinition needed to be additionaly added due they are not used in project and need to be scanned from files
       *
       */
      if (figObj.translateToCppCodeTypeDefinition){
          translatorObj.translateToCppCodeTypeDefinitionArray.push(figObj.translateToCppCodeTypeDefinition(funcParams));
          if (figObj.getDatatype && figObj.getDatatype().startsWith("clusterDatatype_")) {
              translatorObj.typeDefinitionUsedList.push(`${nodeName} -> ${figObj.getNodeLabelText()}`);
          }
      }
      if (
          (figObj.NAME.toLowerCase().search("constantnode") > -1 ||
              figObj.NAME.toLowerCase().search("pointerdatatypenode") > -1) &&
          figObj.getDatatype().toLowerCase().search("clusterdatatype") > -1 &&
          !translatorObj.typeDefinitionUsedList.contains(figObj.getText())
      ){
          translatorObj.typeDefinitionNeededList.add(figObj.getText());
      }






      let lineCountBefore = GraphLang.Utils.getLineCount(cCode);

      if (figObj.translateToCppCode){
        cCode += figObj.translateToCppCode({
            nodeId: figObj.getId(),
            codeLinesOffset: codeLinesOffset + lineCountBefore,
            compileErrorLines: compileErrorLines,
            breakpointParentId: breakpointParentId,
            lineNumberToFind: lineNumberToFind !== null ? lineNumberToFind - GraphLang.Utils.getLineCount(cCode) : null,
            translatorObj: translatorObj
        }).replaceAll("\n", "\n\t");

        //if searching for object which generates line try it here for wires
        if (lineNumberToFind !== null && translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE === null){
            if (GraphLang.Utils.getLineCount(cCode) >= lineNumberToFind) translatorObj.GLOBAL_CODE_OBJECT_GENERATE_CODE_AT_LINE = figObj;
        }
      }

      /*
       *  Update line count since there were some lines generated now in step before
       */
      lineCountBefore = GraphLang.Utils.getLineCount(cCode);

      GraphLang.Utils.errorLinesObjectAssignSourceCanvasObject({
          inputStr: cCode,
          startLine: lineCountBefore,
          errorLines: compileErrorLines,
          lineOffset: codeLinesOffset,
          errorSourceObj: figObj
      });

      /*************************************************************************************************************
       *  BREAKPOINTS
       *************************************************************************************************************/

      /*
       *    Here BREAKPOINT IS ADDED TO LIST
       */
      if (figObj.getUserData() && figObj.getUserData().isSetBreakpoint){
          loopObj.translateToCppCodeBreakpointList.add({
              lineNumber: codeLinesOffset + lineCountBefore,
              objectId: figObj.getId(),
              type: "node",
              parentId: null,       //TODO: need to be done for subnode if is in subnode,  now for testing set to null
              parentName: null,     //TODO: need to be done for subnode if is in subnode,  now for testing set to null
          });
      }
      
      /*
       *    Add nested breakpoints in subnodes to loop object breakpoint list which is handled to owner
       */
      if (figObj.getBreakpointList){
          //NO OFFSET ADDED HERE: nested object got codeLinesOffset + lineCountBefore when translated, so its breakpoint line numbers are already absolute
          figObj.getBreakpointList().each(function(breakpointIndex, breakpointObj){
              loopObj.translateToCppCodeBreakpointList.add(breakpointObj);
          });
      }

      /*************************************************************************************************************
       *  WATCH LIST
       *************************************************************************************************************/

      /*
       *  Check if wires connected to node have set breakpoint, if yes need to add code line into breakpoint list
       *      - this is just for nodes on top canvas not inside loops
       *      - TODO: set parentId, parentName when while loop is part of subnode
       */
      if (figObj.getOutputPorts) {
          figObj.getOutputPorts().each(function (portIndex, portObj) {
              portObj.getConnections().each(function (wireIndex, wireObj) {
                  let currentLineNumber = GraphLang.Utils.getLineCount(cCode);
                  /*
                   *  SET BREAKPOINT ON WIRE
                   */
                  if (wireObj.getUserData() && wireObj.getUserData().isSetBreakpoint) {
                      loopObj.translateToCppCodeBreakpointList.add({
                          lineNumber: currentLineNumber,
                          objectId: wireObj.getId(),
                          objectVariableName: wireObj.getVariableName(),
                          type: "wire",
                          parentId: null,
                          parentName: null
                      });
                  }

                  /*
                   *  SET WATCH ON WIRE - watch can be just on wire since there is where data are floating
                   *      - this is ONLY PLACE where watch for wires is obtained
                   */
                  if (wireObj.getUserData() && wireObj.getUserData().isSetWatch) {
                      loopObj.translateToCppCodeWatchList.add({
                          lineNumber: currentLineNumber,
                          objectId: wireObj.getId(),
                          objectVariableName: wireObj.getVariableName(),
                          type: "wire",
                          parentId: null,
                          parentName: null
                      });
                  }
              });
          });
      }

      /*
       *  Add nested watches in subnodes (ie. loop inside this while loop), line numbers are already absolute
       */
      if (figObj.getWatchList){
          figObj.getWatchList().each(function(watchIndex, watchObj){
              loopObj.translateToCppCodeWatchList.add(watchObj);
          });
      }

      /*
       *  Trigger translateToCppCodePost() if available
       */
      if (figObj.translateToCppCodePost){
         //if there is defined to put something after let's do it
          cCode += figObj.translateToCppCodePost({
              lineNumberToFind: lineNumberToFind !== null ? lineNumberToFind - GraphLang.Utils.getLineCount(cCode) : null,
              translatorObj: translatorObj
          }).replaceAll("\n", "\n\t");
      }

    });

    //watches on wires going out of tunnels, right tunnel output wires are assigned in translateToCppCodePost() which follows this code
    this.addTunnelWiresToWatchList({
      leftTunnelsLineNumber: leftTunnelsWatchLineNumber,
      rightTunnelsLineNumber: GraphLang.Utils.getLineCount(cCode) + codeLinesOffset + 1,
      parentId: breakpointParentId
    });

    return cCode;
  },

  translateToCppCodePost: function(funcParams){
    let translatorObj = Object.hasOwn(funcParams, "translatorObj") ? funcParams.translatorObj : null;
    let lineNumberToFind = Object.hasOwn(funcParams, "lineNumberToFind") ? funcParams.lineNumberToFind : null;

    var cCode = "";
    var endCondition = "";
    var stopTerminal = this.getInputPort("stopTerminal");
    if (stopTerminal.getConnections().getSize() > 0){
      endCondition = stopTerminal.getConnections().get(0).getVariableName();
    }

    let rightTunnelsAssignementOutputCppCode = this.getRightTunnelsAssignementOutputCppCode({
        lineNumberToFind: lineNumberToFind !== null ? lineNumberToFind - GraphLang.Utils.getLineCount(cCode) : null,
        translatorObj: translatorObj
    });
    cCode += rightTunnelsAssignementOutputCppCode.replaceAll("\n", "\n\t");
    cCode += "\n";  //there is replace of \n to \n\t so this will prevent to have last closing while loop intended
    cCode += "}while(!" + endCondition + "); //END WHILE LOOP\n";

    return cCode;
  },

  /*****************************************************************************************************************************************************
   *    TRANSLATE TO Python functions
   *****************************************************************************************************************************************************/ 
  
  /**
   *  @description Python has no do-while, loop is generated as:
   *      while True:
   *          <left tunnels assignment, loop body>          <- translateToPythonCode()
   *          <right tunnels assignment>                    <- translateToPythonCodePost()
   *          if <stop wire>:
   *              break
   *  Returned code is NOT indented at its base level (same as ForLoop), body is indented here.
   */
  translateToPythonCode: function(funcParams = {}){
    let codeLinesOffset = Object.hasOwn(funcParams, "codeLinesOffset") ? funcParams.codeLinesOffset : 0;
    let breakpointParentId = Object.hasOwn(funcParams, "breakpointParentId") ? funcParams.breakpointParentId : null;
    let translatorObj = Object.hasOwn(funcParams, "translatorObj") ? funcParams.translatorObj : null;

    this.getUserData().wasTranslatedToPythonCode = true;
    this.initPythonTranslateBuffers();

    let pythonCode = "";

    //stop wire is assigned inside loop and read after loop body, declare it before loop (same as C++)
    let wireStop = this.getInputPort("stopTerminal").getConnections().first();
    if (wireStop) pythonCode += wireStop.getVariableName() + " = False\n";

    pythonCode += this.getTunnelsDeclarationPythonCode({translatorObj: translatorObj});
    pythonCode += this.getWiresInsideLoopDeclarationPythonCode({translatorObj: translatorObj});
    pythonCode += "while True:\n";

    let bodyCode = "";
    bodyCode += this.getLeftTunnelsWiresAssignementPythonCode({translatorObj: translatorObj});
    let leftTunnelsWatchLineNumber = codeLinesOffset + GraphLang.Utils.getLineCount(pythonCode) + GraphLang.Utils.getLineCount(bodyCode) + 1;
    bodyCode += "# code inside WHILE LOOP\n";
    bodyCode += this.translateAssignedFiguresToPythonCode(funcParams, GraphLang.Utils.getLineCount(pythonCode) + GraphLang.Utils.getLineCount(bodyCode));

    pythonCode += GraphLang.Utils.indentPythonCode(bodyCode);

    //watches on wires going out of tunnels, right tunnel wires get value in translateToPythonCodePost() which is right after this code
    this.addTunnelWiresToPythonWatchList({
      leftTunnelsLineNumber: leftTunnelsWatchLineNumber,
      rightTunnelsLineNumber: codeLinesOffset + GraphLang.Utils.getLineCount(pythonCode) + 1,
      parentId: breakpointParentId
    });

    return pythonCode;
  },

  translateToPythonCodePost: function(funcParams = {}){
    let pythonCode = "";
    let bodyCode = this.getRightTunnelsAssignementOutputPythonCode(funcParams);

    let stopTerminal = this.getInputPort("stopTerminal");
    if (stopTerminal.getConnections().getSize() > 0){
      bodyCode += "if " + stopTerminal.getConnections().get(0).getVariableName() + ":\n";
      bodyCode += GraphLang.Utils.indentPythonCode("break\n");
    }else{
      bodyCode += "# WARNING: stop terminal not connected, infinite loop\n";
      bodyCode += "pass\n";
    }

    pythonCode += GraphLang.Utils.indentPythonCode(bodyCode);
    pythonCode += "# END WHILE LOOP\n";
    return pythonCode;
  }
  
});
