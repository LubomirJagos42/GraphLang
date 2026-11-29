/**
 *  @class GraphLang.Shapes.Basic.Loop2.ClassDatatype
 *  @author Ing. Lubomir Jagos
 *  @description Class datatype, extends cluster (C/C++ struct{}) node. It's rectangle inside which are placed:
 *      - datatype nodes (constants, arrays, clusters, ...) which are translated as class MEMBERS (same as cluster items)
 *      - user defined nodes with schematic inside (jsonDocument not empty) which are translated as class METHODS
 *
 *  C/C++ output:
 *      class classDatatype_<id>_<label> {
 *      public:
 *          int member_a = 0;
 *          void methodName(int in_a, int &out_b);
 *      };
 *      void classDatatype_<id>_<label>::methodName(int in_a, int &out_b){ ...method schematic code... }
 *
 *  Python output:
 *      class classDatatype_<id>_<label>:
 *          def __init__(self):
 *              self.member_a = 0
 *          def methodName(self, in_a):
 *              ...
 *              return [out_b]
 *
 *  Methods are called by GraphLang.Shapes.Basic.ClassCallMethod node.
 *  Method body is created by same translator function as for subnodes (translateToCppCodeSubNode()), this way
 *  method schematic can contain anything what subnode schematic can contain.
 */
GraphLang.Shapes.Basic.Loop2.ClassDatatype = GraphLang.Shapes.Basic.Loop2.ClusterDatatypeNode2.extend({
  NAME: "GraphLang.Shapes.Basic.Loop2.ClassDatatype",

  init: function(attr, setter, getter){
    this._super(attr, setter, getter);

    this.setColor("#2E5C9A");                                               //stroke color, class is blue to be distinguished from cluster
    this.getOutputPort(0).setBackgroundColor("#1F3F73");

    this.userData.isClass = true;
    this.userData.datatype = "classDatatype_notDefinedYet";
    this.getOutputPort(0).userData.datatype = "classDatatype_notDefinedYet";

    this.nodeLabel.setText("className");                                    //this also fill userData.nodeLabel, see nodeLabelChanged()
  },

  /*
   *  Context menu displayed after right click on class, it's cluster menu extended by methods list.
   */
  clusterContextmenu: function(emitter, event){
      let menuItems = {
          "showItemsIndexes": {name: "Show Indexes"},
          "showItemsLabels": {name: "Show Labels"},
          "sep1":   "---------",
          "hideItemsIndexes": {name: "Hide Indexes"},
          "hideItemsLabels": {name: "Hide Labels"},
          "sep2":   "---------",
          "setTerminal": {name: "Set as terminal"},
          "unsetTerminal": {name: "Unset terminal"},
          "sep3":   "---------",
          "setDatatypeMangling": {name: "Set datatype same as class label"},
          "unsetDatatypeMangling": {name: "Use classDatatype_ prefix"},
          "sep4":   "---------",
          "showMethods": {name: "Show methods list"},
      };

      $.contextMenu({
          selector: 'body',
          events: { hide:function(){ $.contextMenu( 'destroy' ); } },
          callback: $.proxy(function(key, options){
             switch(key){
             case "showItemsIndexes":   emitter.addItemsIndexes(); break;
             case "showItemsLabels":    emitter.addItemsLabels(); break;
             case "hideItemsIndexes":   emitter.hideItemsIndexes(); break;
             case "hideItemsLabels":    emitter.hideItemsLabels(); break;
             case "setTerminal":
                emitter.setStroke(3);
                emitter.setDashArray("-");
                emitter.setColor("#2255DD");
                emitter.userData.isTerminal = true;
                break;
             case "unsetTerminal":
                emitter.setStroke(2);
                emitter.setDashArray("");
                emitter.setColor("#2E5C9A");
                emitter.userData.isTerminal = false;
                break;
             case "setDatatypeMangling":
                emitter.userData.isDatatypeSameAsNodeLabel = true;
                emitter.updateDatatype();
                break;
             case "unsetDatatypeMangling":
                emitter.userData.isDatatypeSameAsNodeLabel = false;
                emitter.updateDatatype();
                break;
             case "showMethods":
                let methodsStr = "";
                emitter.getMethods().forEach(function(methodInfo){
                    methodsStr += `${methodInfo.name}(${methodInfo.inputs.map(p => p.datatype + " " + p.name).join(", ")}) -> [${methodInfo.outputs.map(p => p.datatype + " " + p.name).join(", ")}]\n`;
                });
                alert(`Class ${emitter.getDatatype()} methods:\n\n` + (methodsStr.length > 0 ? methodsStr : "no methods, drop user defined node with schematic inside class"));
                break;
             default:
                 break;
             }
          },this),
          x:event.x,
          y:event.y,
          items: menuItems
      });
  },

  /*
   *  Same as cluster, but works also when node is not on canvas yet (during init()).
   */
  nodeLabelChanged: function(nodeEmitter, event){
    let labelText = nodeEmitter.getText().replaceAll(" ","_");
    if (nodeEmitter.getCanvas()) labelText = GraphLang.Utils.getUniqueNodeLabel(nodeEmitter.getCanvas(), labelText);
    this.userData.nodeLabel = labelText;
    nodeEmitter.text = labelText;                                           //this will not fire another event!
    this.updateDatatype();
  },

  updateDatatype: function(){
    this.userData.datatype = this.getDatatype();
    if (this.getOutputPort(0)) this.getOutputPort(0).userData.datatype = this.getDatatype();
  },

  /**
   *  @method getDatatype
   *  @returns {string} class datatype name, IDs are without '-' and are later replaced by numbers by translator
   */
  getDatatype: function(){
    if (this.userData && this.userData.isDatatypeSameAsNodeLabel == true){
      return this.getUserData().nodeLabel;
    }
    return "classDatatype_" + this.getId().replaceAll("-", "") + "_" + this.getUserData().nodeLabel;
  },

  getVariableName: function(){
    return "class_" + this.getId();
  },

  setPersistentAttributes: function(memento){
    this._super(memento);
    this.userData.isClass = true;
    this.updateDatatype();
  },

  /*
   *  Methods are just definitions, they are not called on place where they are drawn, therefore return empty list to not
   *  translate them as standalone functions by translator. Method nested subnodes are translated during method translation.
   */
  getSubNodesWithDiagramInside: function(alreadyTraversedBlocksArray){
    return new draw2d.util.ArrayList();
  },

  /********************************************************************************************************************
   *  CLASS MEMBERS AND METHODS
   ********************************************************************************************************************/

  /**
   *  @method isMethodFigure
   *  @param {Object} figureObj
   *  @returns {boolean} true if figure is user defined node with schematic, such figures are class methods
   */
  isMethodFigure: function(figureObj){
    return figureObj !== null && figureObj !== undefined &&
           figureObj.jsonDocument !== undefined && Array.isArray(figureObj.jsonDocument) && figureObj.jsonDocument.length > 0;
  },

  /**
   *  @method getMethodFigures
   *  @returns {draw2d.util.ArrayList} user defined nodes placed inside class
   */
  getMethodFigures: function(){
    let classObj = this;
    let methodFigures = new draw2d.util.ArrayList();
    this.getAssignedFigures().each(function(figureIndex, figureObj){
      if (classObj.isMethodFigure(figureObj)){
        /*
         *  Method inside class is just definition, its ports are not wired, therefore canvas validation (mandatory connections)
         *  is skipped for it.
         */
        figureObj.validateSelf = function(){ return new draw2d.util.ArrayList(); };
        methodFigures.add(figureObj);
      }
    });
    return methodFigures;
  },

  /**
   *  @method getMemberFigures
   *  @returns {draw2d.util.ArrayList} datatype figures inside class (members), ordered by their index
   */
  getMemberFigures: function(){
    let classObj = this;
    this.addItemsIndexes();                                                 //recalculates assigned figures and set indexes

    /*
     *  Cluster getOrderedItems() removes items from assigned figures list itself, here copy is used to not lose methods
     */
    let memberFigures = new draw2d.util.ArrayList();
    this.getAssignedFigures().clone().each(function(figureIndex, figureObj){
      if (!classObj.isMethodFigure(figureObj) && figureObj.getDatatype) memberFigures.add(figureObj);
    });
    memberFigures.sort(function(a, b){
      return parseInt(a.userData.clusterItemIndex) - parseInt(b.userData.clusterItemIndex);
    });
    return memberFigures;
  },

  /**
   *  @method getMethodNameForFigure
   *  @param {Object} figureObj - method figure
   *  @returns {string} method name, last part of node class name (ie. Demo.Counter.Increment -> Increment)
   */
  getMethodBaseName: function(figureObj){
    let methodName = figureObj.NAME.split(".").pop().replace(/[^A-Za-z0-9_]/g, "_");
    if (/^[0-9]/.test(methodName)) methodName = "m_" + methodName;
    return methodName;
  },

  /**
   *  @method getPortDatatype
   *  @description Port datatype, if not defined on port it is looked up in subnode schematic terminals by port name.
   */
  getMethodPortDatatype: function(figureObj, portObj){
    if (typeof portObj.getDatatype === "function"){
      let portDatatype = portObj.getDatatype();
      if (portDatatype && portDatatype !== "undefined") return portDatatype;
    }
    if (portObj.userData && portObj.userData.datatype) return portObj.userData.datatype;

    for (let element of figureObj.jsonDocument){
      if (element.userData && (element.userData.nodeLabel == portObj.getName() || element.text == portObj.getName()) && element.userData.datatype){
        return element.userData.datatype;
      }
    }
    return "undefined";
  },

  /**
   *  @method getMethods
   *  @returns {Object[]} list of methods {name, figure, nodeName, inputs: [{name, datatype}], outputs: [{name, datatype}]}
   *  Inputs and outputs are in same order as node ports, this is same order as subnode function parameters.
   */
  getMethods: function(){
    let classObj = this;
    let methods = [];
    let usedNames = [];
    this.getMethodFigures().each(function(figureIndex, figureObj){
      let methodName = classObj.getMethodBaseName(figureObj);
      while (usedNames.includes(methodName)) methodName += "_2";
      usedNames.push(methodName);

      let methodInfo = {name: methodName, figure: figureObj, nodeName: figureObj.NAME, inputs: [], outputs: []};
      figureObj.getInputPorts().each(function(portIndex, portObj){
        methodInfo.inputs.push({name: portObj.getName(), datatype: classObj.getMethodPortDatatype(figureObj, portObj)});
      });
      figureObj.getOutputPorts().each(function(portIndex, portObj){
        methodInfo.outputs.push({name: portObj.getName(), datatype: classObj.getMethodPortDatatype(figureObj, portObj)});
      });
      methods.push(methodInfo);
    });
    return methods;
  },

  getMethodByName: function(methodName){
    for (let methodInfo of this.getMethods()){
      if (methodInfo.name == methodName) return methodInfo;
    }
    return null;
  },

  /**
   *  @method splitCppParams
   *  @description Split C/C++ function params string by top level ',' (not inside <>, (), [], {}), default values are removed.
   *  @returns {string[]}
   */
  splitCppParams: function(paramsStr){
    let params = [];
    let depth = 0;
    let current = "";
    for (let ch of paramsStr){
      if ("<([{".includes(ch)) depth++;
      if (">)]}".includes(ch)) depth--;
      if (ch == "," && depth == 0){
        params.push(current);
        current = "";
      }else{
        current += ch;
      }
    }
    if (current.trim().length > 0) params.push(current);

    return params.map(function(paramStr){
      let defaultValueIndex = -1;
      let paramDepth = 0;
      for (let k = 0; k < paramStr.length; k++){
        if ("<([{".includes(paramStr[k])) paramDepth++;
        if (">)]}".includes(paramStr[k])) paramDepth--;
        if (paramStr[k] == "=" && paramDepth == 0){ defaultValueIndex = k; break; }
      }
      if (defaultValueIndex > -1) paramStr = paramStr.substring(0, defaultValueIndex);
      return paramStr.trim();
    });
  },

  /********************************************************************************************************************
   *  TRANSLATE TO C/C++
   ********************************************************************************************************************/

  /**
   *  @method translateMethodToCppCode
   *  @description Method schematic is translated by translator same way as subnode function, then generated function is
   *  removed from free functions list and returned as class method declaration and definition.
   *  @returns {Object} {declaration: string, definition: string}
   */
  translateMethodToCppCode: function(translatorObj, methodInfo){
    let functionName = methodInfo.figure.translateToCppCodeFunctionName();
    let functionsCountBefore = translatorObj.translateToCppCodeFunctionsArray.getSize();

    translatorObj.translateToCppCodeSubNode({
      translatorObj: translatorObj,
      nodeObj: methodInfo.figure,
      schematicOwnerId: this.getId(),
      schematicOwnerName: this.NAME
    });

    /*
     *  Last pushed function is method itself, before it there could be nested subnodes functions which stays as free functions.
     */
    let functionInfo = null;
    if (translatorObj.translateToCppCodeFunctionsArray.getSize() > functionsCountBefore){
      functionInfo = translatorObj.translateToCppCodeFunctionsArray.last();
      translatorObj.translateToCppCodeFunctionsArray.removeElementAt(translatorObj.translateToCppCodeFunctionsArray.getSize() - 1);
    }
    if (functionInfo === null){
      return {declaration: `\t/* ERROR: method ${methodInfo.name} cannot be translated */\n`, definition: ""};
    }

    let functionCode = functionInfo.code;
    let headerMatch = functionCode.match(new RegExp("^([^\\n]*?)\\s*\\b" + functionName + "\\s*\\(([^\\n]*)\\)\\s*\\{"));
    if (!headerMatch){
      return {declaration: `\t/* ERROR: method ${methodInfo.name} header not found in generated code */\n`, definition: ""};
    }

    let returnDatatype = headerMatch[1].trim().length > 0 ? headerMatch[1].trim() : "void";
    let params = this.splitCppParams(headerMatch[2]).join(", ");
    let body = functionCode.substring(headerMatch[0].length);

    let declaration = `\t${returnDatatype} ${methodInfo.name}(${params});\n`;
    let definition = `${returnDatatype} ${this.getDatatype()}::${methodInfo.name}(${params}){` + body;

    return {declaration: declaration, definition: definition};
  },

  translateToCppCodeTypeDefinition: function(funcParams){
    let translatorObj = (funcParams && Object.hasOwn(funcParams, "translatorObj")) ? funcParams.translatorObj : null;
    let classObj = this;
    let cCode = "";

    this.addItemsIndexes();
    this.addItemsLabels();

    let memberFigures = this.getMemberFigures();

    /*
     *  Nested clusters, classes as members are defined before this class. RECURSIVE.
     */
    memberFigures.each(function(figureIndex, figureObj){
      let figureNameLower = figureObj.NAME.toLowerCase();
      if (translatorObj && figureObj.translateToCppCodeTypeDefinition && (figureNameLower.search('cluster') > -1 || figureNameLower.search('classdatatype') > -1)){
        translatorObj.translateToCppCodeTypeDefinitionArray.push(figureObj.translateToCppCodeTypeDefinition({translatorObj: translatorObj}));
        translatorObj.translateToCppCodeAdditionalId.add(figureObj.getId());
        translatorObj.translateToCppCodeAdditionalIdNoHyphen.add(figureObj.getId().replaceAll('-', ''));
      }
    });

    cCode += "class " + this.getDatatype() + " {\n";
    cCode += "public:\n";

    /*
     *  MEMBERS, same as cluster items
     */
    memberFigures.each(function(figureIndex, figureObj){
      if (figureObj.translateToCppCodeDeclaration){
        cCode += "\t" + figureObj.translateToCppCodeDeclaration(funcParams);
      }else if (figureObj.getDatatype){
        cCode += "\t" + figureObj.getDatatype() + " " + figureObj.userData.nodeLabel + ";\n";
      }
    });

    /*
     *  METHODS, declaration inside class, definition is pushed into translator functions list which is printed after all type definitions
     */
    this.getMethods().forEach(function(methodInfo){
      if (translatorObj === null){
        cCode += `\t/* method ${methodInfo.name}: no translator object, cannot translate */\n`;
        return;
      }
      let methodCode = classObj.translateMethodToCppCode(translatorObj, methodInfo);
      cCode += methodCode.declaration;
      if (methodCode.definition.length > 0){
        translatorObj.translateToCppCodeFunctionsArray.push({
          node_owner_id: classObj.getId(),
          node_owner_name: classObj.NAME,
          node_id: methodInfo.figure.getId(),
          node_name: methodInfo.nodeName,
          code: methodCode.definition
        });
      }
    });

    cCode += "};\n";
    return cCode;
  },

  translateToCppCodeDeclaration: function(){
    return this.getDatatype() + " " + this.getVariableName() + ";\n";
  },

  translateToCppCodeAsParam: function(){
    return this.getDatatype() + " " + this.getVariableName();
  },

  translateToCppCode: function(){
    let cCode = "";
    let variableName = this.getVariableName();
    this.getOutputPort(0).getConnections().each(function(connectionIndex, connectionObj){
        cCode += connectionObj.getVariableName() + ' = ' + variableName + ";\n";
    });
    return cCode;
  },

  /********************************************************************************************************************
   *  TRANSLATE TO PYTHON
   ********************************************************************************************************************/

  translateMethodToPythonCode: function(translatorObj, methodInfo){
    let functionName = methodInfo.figure.translateToPythonCodeFunctionName();
    let functionsCountBefore = translatorObj.translateToPythonCodeFunctionsArray.getSize();

    translatorObj.translateToPythonCodeSubNode({
      translatorObj: translatorObj,
      nodeObj: methodInfo.figure,
      schematicOwnerId: this.getId(),
      schematicOwnerName: this.NAME
    });

    if (translatorObj.translateToPythonCodeFunctionsArray.getSize() <= functionsCountBefore){
      return `# ERROR: method ${methodInfo.name} cannot be translated\n`;
    }
    let functionInfo = translatorObj.translateToPythonCodeFunctionsArray.last();
    translatorObj.translateToPythonCodeFunctionsArray.removeElementAt(translatorObj.translateToPythonCodeFunctionsArray.getSize() - 1);

    //def Name(a, b):  ->  def methodName(self, a, b):
    return functionInfo.code.replace(
      new RegExp("^def\\s+" + functionName + "\\s*\\(\\s*([^\\n]*?)\\)\\s*:"),
      (match, params) => `def ${methodInfo.name}(self${params.length > 0 ? ", " + params : ""}):`
    );
  },

  translateToPythonCodeTypeDefinition: function(funcParams){
    let translatorObj = (funcParams && Object.hasOwn(funcParams, "translatorObj")) ? funcParams.translatorObj : null;
    let classObj = this;

    this.addItemsIndexes();
    this.addItemsLabels();

    let pythonCode = `class ${this.getDatatype()}:\n`;

    let initCode = "";
    this.getMemberFigures().each(function(figureIndex, figureObj){
      let memberName = figureObj.userData.nodeLabel;
      let memberValue = "None";
      if (typeof figureObj.getText === "function" && figureObj.getDatatype && GraphLang.Utils.toPythonLiteral){
        memberValue = GraphLang.Utils.toPythonLiteral(figureObj.getText(), figureObj.getDatatype());
      }
      if (figureObj.NAME.toLowerCase().search("class") > -1 && figureObj.getDatatype) memberValue = figureObj.getDatatype() + "()";
      initCode += `self.${memberName} = ${memberValue}\n`;
    });
    pythonCode += GraphLang.Utils.indentPythonCode(`def __init__(self):\n` + GraphLang.Utils.indentPythonCode(GraphLang.Utils.ensurePythonBlockNotEmpty(initCode)));

    this.getMethods().forEach(function(methodInfo){
      if (translatorObj === null) return;
      pythonCode += GraphLang.Utils.indentPythonCode(classObj.translateMethodToPythonCode(translatorObj, methodInfo));
    });

    return pythonCode;
  },

  translateToPythonCodeDeclaration: function(funcParams){
    return `${this.getVariableName()} = ${this.getDatatype()}()\n`;
  },

  translateToPythonCode: function(funcParams){
    let pythonCode = "";
    let variableName = this.getVariableName();
    this.getOutputPort(0).getConnections().each(function(connectionIndex, connectionObj){
        pythonCode += connectionObj.getVariableName() + " = " + variableName + "\n";
    });
    return pythonCode;
  },

  symbolPicture: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMTAiIGhlaWdodD0iNzUiIHZpZXdCb3g9IjAgMCAxMTAgNzUiPjxyZWN0IHg9IjMiIHk9IjMiIHdpZHRoPSIxMDQiIGhlaWdodD0iNjkiIGZpbGw9IiNmNGY3ZmMiIHN0cm9rZT0iIzJFNUM5QSIgc3Ryb2tlLXdpZHRoPSIzIi8+PHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMzgiIGhlaWdodD0iMTQiIGZpbGw9IiNjOWQ2ZWEiIHN0cm9rZT0iIzU1NSIvPjx0ZXh0IHg9IjI5IiB5PSIyMSIgZm9udC1zaXplPSIxMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIj5pbnQgYTwvdGV4dD48cmVjdCB4PSIxMCIgeT0iMjgiIHdpZHRoPSIzOCIgaGVpZ2h0PSIxNCIgZmlsbD0iI2M5ZDZlYSIgc3Ryb2tlPSIjNTU1Ii8+PHRleHQgeD0iMjkiIHk9IjM5IiBmb250LXNpemU9IjEwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiPmRibCBiPC90ZXh0PjxyZWN0IHg9IjU4IiB5PSIxMCIgd2lkdGg9IjQyIiBoZWlnaHQ9IjMyIiByeD0iNCIgZmlsbD0iI2ZmZmZmZiIgc3Ryb2tlPSIjMkU1QzlBIiBzdHJva2Utd2lkdGg9IjIiLz48dGV4dCB4PSI3OSIgeT0iMzAiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtd2VpZ2h0PSJib2xkIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iQXJpYWwiIGZpbGw9IiMyRTVDOUEiPmYoKTwvdGV4dD48cmVjdCB4PSIzMCIgeT0iNTIiIHdpZHRoPSI1MCIgaGVpZ2h0PSIxNCIgZmlsbD0iIzAwMCIvPjx0ZXh0IHg9IjU1IiB5PSI2MyIgZm9udC1zaXplPSIxMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmaWxsPSIjZmZmIj5jbGFzczwvdGV4dD48Y2lyY2xlIGN4PSIxMDUiIGN5PSIzNyIgcj0iNCIgZmlsbD0iIzFGM0Y3MyIvPjwvc3ZnPg=="

});
