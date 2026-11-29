/**
 *  @class GraphLang.Shapes.Basic.ClassCallMethod
 *  @author Ing. Lubomir Jagos
 *  @description Call method of class object, extended unbundle node. Class object (wire from GraphLang.Shapes.Basic.Loop2.ClassDatatype
 *  or from another ClassCallMethod classOutput) is wired into "classInput". Right click on node shows context menu with methods of
 *  connected class, after method is chosen its input parameters are listed on LEFT side (input ports) and returned values on RIGHT
 *  side (output ports). Class object after method call is on "classOutput" port, so more calls could be chained.
 *
 *  C/C++ output:
 *      int classMethodOut_<id>_<port>;
 *      classWire.methodName(inWire1, inWire2, classMethodOut_<id>_<port>);
 *      outWire = classMethodOut_<id>_<port>;
 *      classOutWire = classWire;
 *
 *  Python output:
 *      [classMethodOut_<id>_<port>] = classWire.methodName(inWire1, inWire2)
 *      outWire = classMethodOut_<id>_<port>
 *      classOutWire = classWire
 */
GraphLang.Shapes.Basic.ClassCallMethod = GraphLang.Shapes.Basic.UnbundleByName.extend({

    NAME: "GraphLang.Shapes.Basic.ClassCallMethod",

    init: function(attr, setter, getter){
        /*
         *  Unbundle layout (one column of items) is not used, there are two columns (inputs, outputs) and header,
         *  therefore layout init is called directly.
         */
        draw2d.shape.layout.FlexGridLayout.prototype.init.call(this, $.extend({
            bgColor: "#dfe6f2",
            color: "#2E5C9A",
            stroke: 1,
            radius: 3,
            columns: "grow, grow",
            rows: "grow, grow"
        }, attr), setter, getter);

        let callNodeObj = this;
        let colorObj = new GraphLang.Utils.Color();

        this.persistPorts = false;

        /*
         *  HEADER with method name, class input on left, class output on right
         */
        this.header = new GraphLang.Shapes.Basic.Label({
            text: "method?",
            stroke: 0,
            radius: 0,
            bgColor: "#2E5C9A",
            fontColor: "#FFFFFF",
            bold: true,
            resizeable: true,                                                   //stretched over both columns, so class ports are on node edges
            padding: {left: 10, top: 3, right: 10, bottom: 3}
        });
        this.header.userData = {type: "classCallMethodHeader"};
        this.add(this.header, {row: 0, col: 0, colspan: 2});

        this.portClusterType = this.header.createPort("input");                 //same name as in unbundle, there are functions using it
        this.portClusterType.setName("classInput");
        this.portClusterType.setBackgroundColor("#1F3F73");
        this.portClusterType.userData = {datatype: "undefined"};
        this.portClusterType.getDatatype = function(){ return callNodeObj.getConnectedClassDatatype(); };

        this.portClassOutput = this.header.createPort("output");
        this.portClassOutput.setName("classOutput");
        this.portClassOutput.setBackgroundColor("#1F3F73");
        this.portClassOutput.setMaxFanOut(20);
        this.portClassOutput.userData = {datatype: "undefined"};
        this.portClassOutput.getDatatype = function(){ return callNodeObj.getConnectedClassDatatype(); };
        this.decorateOutputPort(this.portClassOutput);

        /*
         *  INPUTS (method params) left column, OUTPUTS (returned values) right column, right column is named "items" as in unbundle
         */
        this.inputItems = new draw2d.shape.layout.VerticalLayout();
        this.items = new draw2d.shape.layout.VerticalLayout();
        this.add(this.inputItems, {row: 1, col: 0});
        this.add(this.items, {row: 1, col: 1});

        //DEFAULT EXECUTION ORDER
        this.userData = {};
        this.userData.executionOrder = -1;
        this.userData.wasTranslatedToCppCode = false;
        this.userData.isClassCall = true;
        this.userData.classMethod = null;      //{name, inputs: [{name, datatype}], outputs: [{name, datatype}]}, stored in file

        /*
         *  Context menu, on whole node and on its parts
         */
        let showMenu = function(emitter, event){ callNodeObj.showMethodsContextMenu(event); };
        this.on("contextmenu", showMenu);
        this.header.on("contextmenu", showMenu);
        this.inputItems.on("contextmenu", showMenu);
        this.items.on("contextmenu", showMenu);
    },

    /**
     *  @method decorateOutputPort
     *  @description Output ports are on nested labels, add functions used by translator and execution order calculation.
     */
    decorateOutputPort: function(portObj){
        let callNodeObj = this;
        portObj.getExecutionOrder = function(){
            return callNodeObj.getUserData().executionOrder;
        };
        portObj.getTopParentNode = function(){
            return callNodeObj;
        };
    },

    /********************************************************************************************************************
     *  CONNECTED CLASS
     ********************************************************************************************************************/

    /**
     *  @method getConnectedClassDatatype
     *  @returns {string} class datatype of wire connected to classInput, "undefined" if not connected
     */
    getConnectedClassDatatype: function(){
        let connections = this.portClusterType.getConnections();
        if (connections.getSize() == 0) return "undefined";

        let sourcePort = connections.first().getSource();
        if (typeof sourcePort.getDatatype === "function"){
            let datatype = sourcePort.getDatatype();
            if (datatype && datatype !== "undefined") return datatype;
        }
        let sourceNode = sourcePort.getParent();
        if (sourceNode && typeof sourceNode.getDatatype === "function"){
            let datatype = sourceNode.getDatatype();
            if (datatype) return datatype;
        }
        if (sourcePort.userData && sourcePort.userData.datatype) return sourcePort.userData.datatype;
        return "undefined";
    },

    /**
     *  @method getConnectedCluster
     *  @description Overwritten unbundle function, returns class node definition (GraphLang.Shapes.Basic.Loop2.ClassDatatype) for connected wire.
     *  Class is searched on current canvas, then in schematics of user defined nodes.
     */
    getConnectedCluster: function(){
        let classDatatype = this.getConnectedClassDatatype();
        if (classDatatype == "undefined") return null;

        let classObj = null;
        let isClassDefinition = (figureObj) => figureObj.NAME && figureObj.NAME.toLowerCase().search("classdatatype") > -1 &&
                                               typeof figureObj.getDatatype === "function" && figureObj.getDatatype() == classDatatype;

        if (this.getCanvas()){
            this.getCanvas().getFigures().each(function(figureIndex, figureObj){
                if (isClassDefinition(figureObj)) classObj = figureObj;
            });
        }

        if (classObj === null && typeof global_allUserDefinedNodesList !== "undefined"){
            for (let nodeName of global_allUserDefinedNodesList){
                let nodeObj = null;
                try{ nodeObj = eval(`new ${nodeName}()`); }catch(e){ continue; }
                if (!nodeObj.jsonDocument) continue;
                for (let element of nodeObj.jsonDocument){
                    if (element.type && element.type.toLowerCase().search("classdatatype") > -1 && element.userData && element.userData.datatype == classDatatype){
                        GraphLang.Utils.displayContents2(nodeObj.jsonDocument, appCanvas2);
                        classObj = appCanvas2.getFigure(element.id);
                        break;
                    }
                }
                if (classObj !== null) break;
            }
        }

        return classObj;
    },

    getConnectedClass: function(){
        return this.getConnectedCluster();
    },

    getDatatype: function(){
        return this.getConnectedClassDatatype();
    },

    /********************************************************************************************************************
     *  METHOD SELECTION
     ********************************************************************************************************************/

    showMethodsContextMenu: function(event){
        let callNodeObj = this;
        let menuItems = {};
        let classObj = this.getConnectedClass();
        let methods = classObj ? classObj.getMethods() : [];

        if (classObj === null){
            menuItems["noClass"] = {name: "Connect class to left input first", disabled: true};
        }else if (methods.length == 0){
            menuItems["noMethods"] = {name: `Class ${classObj.getUserData().nodeLabel} has no methods`, disabled: true};
        }else{
            for (let methodInfo of methods){
                let signature = `${methodInfo.name}(${methodInfo.inputs.map(p => p.name).join(", ")})`;
                if (methodInfo.outputs.length > 0) signature += ` -> ${methodInfo.outputs.map(p => p.name).join(", ")}`;
                menuItems["method:" + methodInfo.name] = {name: signature};
            }
        }
        menuItems["sep1"] = "---------";
        menuItems["refresh"] = {name: "Refresh ports from class definition"};

        $.contextMenu({
            selector: 'body',
            events: { hide: function(){ $.contextMenu('destroy'); } },
            callback: $.proxy(function(key, options){
                if (key.startsWith("method:")){
                    callNodeObj.selectMethod(key.substring("method:".length));
                }else if (key == "refresh" && callNodeObj.userData.classMethod){
                    callNodeObj.selectMethod(callNodeObj.userData.classMethod.name);
                }
            }, this),
            x: event.x,
            y: event.y,
            items: menuItems
        });
    },

    /**
     *  @method selectMethod
     *  @param {string} methodName - method name in connected class
     *  @description Store method signature into userData and create input/output ports for it.
     */
    selectMethod: function(methodName){
        let classObj = this.getConnectedClass();
        if (classObj === null){
            console.error(`${this.NAME} id: ${this.getId()} cannot select method "${methodName}", no class connected`);
            return;
        }
        let methodInfo = classObj.getMethodByName(methodName);
        if (methodInfo === null){
            console.error(`${this.NAME} id: ${this.getId()} method "${methodName}" not found in class ${classObj.getDatatype()}`);
            this.header.setText(methodName + " (not found)");
            this.header.setBackgroundColor("#C0392B");
            return;
        }

        this.userData.classMethod = {
            name: methodInfo.name,
            inputs: methodInfo.inputs.map(p => ({name: p.name, datatype: p.datatype})),
            outputs: methodInfo.outputs.map(p => ({name: p.name, datatype: p.datatype}))
        };
        this.createMethodPorts();
    },

    /**
     *  @method createMethodPorts
     *  @description Create input and output labels with ports based on userData.classMethod, already connected wires to ports
     *  with same name are kept.
     */
    createMethodPorts: function(){
        let callNodeObj = this;
        let colorObj = new GraphLang.Utils.Color();
        let methodInfo = this.userData.classMethod;

        /*
         *  remember wires connected to current ports to reconnect them to ports with same name
         */
        let oldConnections = [];
        let removeItems = function(layoutObj){
            layoutObj.getChildren().clone().each(function(itemIndex, itemObj){
                itemObj.getPorts().each(function(portIndex, portObj){
                    portObj.getConnections().clone().each(function(connectionIndex, connectionObj){
                        oldConnections.push({portName: portObj.getName(), source: connectionObj.getSource(), target: connectionObj.getTarget(), connection: connectionObj});
                        if (connectionObj.getCanvas()) connectionObj.getCanvas().remove(connectionObj);
                    });
                });
                layoutObj.remove(itemObj);
            });
        };
        removeItems(this.inputItems);
        removeItems(this.items);

        if (methodInfo === null || methodInfo === undefined){
            this.header.setText("method?");
            this.resetPortsCache();
            return;
        }

        this.header.setText(methodInfo.name);
        this.header.setBackgroundColor("#2E5C9A");

        let createItemLabel = function(text){
            return new GraphLang.Shapes.Basic.Label({
                text: text,
                stroke: 0,
                radius: 0,
                bgColor: null,
                padding: {left: 10, top: 3, right: 10, bottom: 3},
                fontColor: "#2a2a2a"
            });
        };

        methodInfo.inputs.forEach(function(paramInfo){
            let label = createItemLabel(paramInfo.name);
            let port = label.createPort("input");
            port.setName("methodIn_" + paramInfo.name);
            port.userData = {datatype: paramInfo.datatype, methodParamName: paramInfo.name};
            port.useGradient = false;
            port.setBackgroundColor(colorObj.getByName(paramInfo.datatype));
            callNodeObj.inputItems.add(label);
        });

        methodInfo.outputs.forEach(function(paramInfo){
            let label = createItemLabel(paramInfo.name);
            let port = label.createPort("output");
            port.setName("methodOut_" + paramInfo.name);
            port.setMaxFanOut(20);
            port.userData = {datatype: paramInfo.datatype, methodParamName: paramInfo.name};
            port.useGradient = false;
            port.setBackgroundColor(colorObj.getByName(paramInfo.datatype));
            port.getDatatype = function(){ return this.userData.datatype; };
            callNodeObj.decorateOutputPort(port);
            callNodeObj.items.add(label);
        });

        this.resetPortsCache();

        /*
         *  reconnect wires to ports with same name
         */
        let canvas = this.getCanvas();
        if (canvas){
            oldConnections.forEach(function(connectionInfo){
                let newPort = callNodeObj.getPort(connectionInfo.portName);
                if (!newPort) return;
                let isOutput = connectionInfo.portName.startsWith("methodOut_");
                let connection = connectionInfo.connection;
                connection.setSource(isOutput ? newPort : connectionInfo.source);
                connection.setTarget(isOutput ? connectionInfo.target : newPort);
                canvas.add(connection);
            });
        }
    },

    /********************************************************************************************************************
     *  PORTS
     ********************************************************************************************************************/

    resetPortsCache: function(){
        this.cachedPorts = null;
        if (this.inputItems) this.inputItems.cachedPorts = null;
        if (this.items) this.items.cachedPorts = null;
    },

    /*
     *  IMPORTANT, class input and method params inputs are returned to have them included in execution order calculation.
     */
    getInputPorts: function(){
        let inputPorts = new draw2d.util.ArrayList();
        if (this.portClusterType) inputPorts.add(this.portClusterType);
        if (this.inputItems){
            this.inputItems.getChildren().each(function(childIndex, childObj){
                inputPorts.addAll(childObj.getInputPorts());
            });
        }
        return inputPorts;
    },

    /*
     *  Ports are on nested labels and draw2d caches ports list of layouts, therefore ports are searched explicitly by name,
     *  this is used also when wires are loaded from file.
     */
    getPort: function(portName){
        let allPorts = [this.portClusterType, this.portClassOutput].concat(this.getMethodInputPorts(), this.getMethodOutputPorts());
        for (let portObj of allPorts){
            if (portObj && portObj.getName() === portName) return portObj;
        }
        return null;
    },

    getMethodInputPorts: function(){
        let ports = [];
        this.inputItems.getChildren().each(function(childIndex, childObj){
            childObj.getInputPorts().each(function(portIndex, portObj){ ports.push(portObj); });
        });
        return ports;
    },

    getMethodOutputPorts: function(){
        let ports = [];
        this.items.getChildren().each(function(childIndex, childObj){
            childObj.getOutputPorts().each(function(portIndex, portObj){ ports.push(portObj); });
        });
        return ports;
    },

    /********************************************************************************************************************
     *  PERSISTENCE
     ********************************************************************************************************************/

    getPersistentAttributes: function(){
        return draw2d.shape.layout.FlexGridLayout.prototype.getPersistentAttributes.call(this);
    },

    setPersistentAttributes: function(memento){
        draw2d.shape.layout.FlexGridLayout.prototype.setPersistentAttributes.call(this, memento);
        this.setId(memento.id);
        if (!this.userData) this.userData = {};
        this.userData.isClassCall = true;
        if (this.userData.classMethod === undefined) this.userData.classMethod = null;
        this.createMethodPorts();
    },

    /********************************************************************************************************************
     *  VALIDATION
     ********************************************************************************************************************/

    validateSelf: function(canvasOwnerName, clusterDefinitionArray){
        let errorList = new draw2d.util.ArrayList();
        let addError = (message) => {
            errorList.add({
                canvasOwnerName: canvasOwnerName,
                figureId: this.getId(),
                figureName: this.NAME,
                type: message,
                message: `${this.NAME} id: ${this.getId()} ${message}`
            });
            console.warn(errorList.last());
        };

        if (this.portClusterType.getConnections().getSize() == 0){
            addError("CLASS_INPUT_NOT_CONNECTED");
            return errorList;
        }
        if (!this.userData.classMethod){
            addError("CLASS_METHOD_NOT_SELECTED");
            return errorList;
        }

        let classObj = this.getConnectedClass();
        if (classObj && classObj.getMethodByName(this.userData.classMethod.name) === null){
            this.header.setBackgroundColor("#C0392B");
            addError("CLASS_METHOD_NOT_EXISTS");
        }else{
            this.header.setBackgroundColor("#2E5C9A");
        }
        return errorList;
    },

    /********************************************************************************************************************
     *  TRANSLATE TO C/C++
     ********************************************************************************************************************/

    getClassInputWireName: function(){
        let connections = this.portClusterType.getConnections();
        return connections.getSize() > 0 ? connections.first().getVariableName() : null;
    },

    getMethodOutputVariableName: function(portObj){
        return "classMethodOut_" + this.getId() + "_" + portObj.userData.methodParamName.replace(/[^A-Za-z0-9_]/g, "_");
    },

    /**
     *  @method getMethodInputArgs
     *  @param {string} commentStart - comment start for language
     *  @returns {string[]} wire names connected to method params, for not connected param error comment
     */
    getMethodInputArgs: function(errorComment){
        let callNodeObj = this;
        return this.getMethodInputPorts().map(function(portObj){
            let connections = portObj.getConnections();
            if (connections.getSize() > 0) return connections.first().getVariableName();
            return errorComment(`param ${portObj.userData.methodParamName} not connected`);
        });
    },

    translateToCppCode: function(funcParams){
        let callNodeObj = this;
        let cCode = "";
        let methodInfo = this.userData.classMethod;
        let classWire = this.getClassInputWireName();

        if (classWire === null) return `/* ERROR: ${this.NAME} id: ${this.getId()} class input not connected */\n`;
        if (!methodInfo) return `/* ERROR: ${this.NAME} id: ${this.getId()} no method selected */\n`;

        cCode += `/*ClassCallMethod ${methodInfo.name}*/\n`;

        let args = this.getMethodInputArgs((msg) => `/* ERROR: ${msg} */`);
        let outputAssignment = "";
        this.getMethodOutputPorts().forEach(function(portObj){
            let outputVariableName = callNodeObj.getMethodOutputVariableName(portObj);
            cCode += `${portObj.userData.datatype} ${outputVariableName};\n`;
            args.push(outputVariableName);
            portObj.getConnections().each(function(connectionIndex, connectionObj){
                outputAssignment += `${connectionObj.getVariableName()} = ${outputVariableName};\n`;
            });
        });

        cCode += `${classWire}.${methodInfo.name}(${args.join(", ")});\n`;
        cCode += outputAssignment;

        this.portClassOutput.getConnections().each(function(connectionIndex, connectionObj){
            cCode += `${connectionObj.getVariableName()} = ${classWire};\n`;
        });

        return cCode;
    },

    /********************************************************************************************************************
     *  TRANSLATE TO PYTHON
     ********************************************************************************************************************/

    translateToPythonCode: function(funcParams){
        let callNodeObj = this;
        let pythonCode = "";
        let methodInfo = this.userData.classMethod;
        let classWire = this.getClassInputWireName();

        if (classWire === null) return `# ERROR: ${this.NAME} id: ${this.getId()} class input not connected\n`;
        if (!methodInfo) return `# ERROR: ${this.NAME} id: ${this.getId()} no method selected\n`;

        let args = this.getMethodInputArgs((msg) => "None");
        let callCode = `${classWire}.${methodInfo.name}(${args.join(", ")})`;

        let outputNames = [];
        let outputAssignment = "";
        this.getMethodOutputPorts().forEach(function(portObj){
            let outputVariableName = callNodeObj.getMethodOutputVariableName(portObj);
            outputNames.push(outputVariableName);
            portObj.getConnections().each(function(connectionIndex, connectionObj){
                outputAssignment += `${connectionObj.getVariableName()} = ${outputVariableName}\n`;
            });
        });

        if (outputNames.length > 0) pythonCode += `[${outputNames.join(", ")}] = ${callCode}\n`;
        else pythonCode += callCode + "\n";
        pythonCode += outputAssignment;

        this.portClassOutput.getConnections().each(function(connectionIndex, connectionObj){
            pythonCode += `${connectionObj.getVariableName()} = ${classWire}\n`;
        });

        return pythonCode;
    },

    symbolPicture: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI5MCIgaGVpZ2h0PSI3MCIgdmlld0JveD0iMCAwIDkwIDcwIj48cmVjdCB4PSI2IiB5PSIzIiB3aWR0aD0iNzgiIGhlaWdodD0iNjQiIHJ4PSIzIiBmaWxsPSIjZGZlNmYyIiBzdHJva2U9IiMyRTVDOUEiIHN0cm9rZS13aWR0aD0iMS41Ii8+PHJlY3QgeD0iNiIgeT0iMyIgd2lkdGg9Ijc4IiBoZWlnaHQ9IjE4IiBmaWxsPSIjMkU1QzlBIi8+PHRleHQgeD0iNDUiIHk9IjE2IiBmb250LXNpemU9IjExIiBmb250LXdlaWdodD0iYm9sZCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmaWxsPSIjZmZmIj4ubWV0aG9kKCk8L3RleHQ+PGNpcmNsZSBjeD0iNiIgY3k9IjEyIiByPSI0IiBmaWxsPSIjMUYzRjczIi8+PGNpcmNsZSBjeD0iODQiIGN5PSIxMiIgcj0iNCIgZmlsbD0iIzFGM0Y3MyIvPjx0ZXh0IHg9IjEyIiB5PSIzOCIgZm9udC1zaXplPSIxMCIgZm9udC1mYW1pbHk9IkFyaWFsIj5hPC90ZXh0Pjx0ZXh0IHg9IjEyIiB5PSI1NiIgZm9udC1zaXplPSIxMCIgZm9udC1mYW1pbHk9IkFyaWFsIj5iPC90ZXh0Pjx0ZXh0IHg9Ijc4IiB5PSI0NyIgZm9udC1zaXplPSIxMCIgdGV4dC1hbmNob3I9ImVuZCIgZm9udC1mYW1pbHk9IkFyaWFsIj5yZXM8L3RleHQ+PGNpcmNsZSBjeD0iNiIgY3k9IjM1IiByPSIzLjUiIGZpbGw9IiMzN0IxREUiLz48Y2lyY2xlIGN4PSI2IiBjeT0iNTMiIHI9IjMuNSIgZmlsbD0iIzM3QjFERSIvPjxjaXJjbGUgY3g9Ijg0IiBjeT0iNDQiIHI9IjMuNSIgZmlsbD0iIzM3QjFERSIvPjwvc3ZnPg=="

});
