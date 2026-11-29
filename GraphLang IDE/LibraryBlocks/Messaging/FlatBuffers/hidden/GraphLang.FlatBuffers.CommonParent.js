/**
 *  @author LuboJ
 *  @description Common parent of GraphLang.FlatBuffers nodes (Serialize, Deserialize).
 *  Datatype of connected wire (scalar, std::string, std::vector<T>, std::complex<T>, cluster) is described as FlatBuffers schema
 *  by GraphLang.Utils.FlatBuffers (GraphLangUtils/FlatBuffersSchema.js). Schema is registered during code translation and sent
 *  to server with compile request, server runs flatc and generated <schema>_generated.h / <schema>_generated.py are used
 *  by generated code (flatc object API).
 *
 *  Schema name: userData.fbSchemaName, when empty it is derived from datatype (cluster label, Value_<type>, ...).
 *  Same datatype gives same schema, so Serialize and Deserialize nodes (also in different programs, ie. GUI) are compatible.
 *
 *  Right click menu (added to UserDefinedNode menu): set schema name, show .fbs schema, generate code on server (flatc) for GUI application.
 */
GraphLang.FlatBuffers.CommonParent = GraphLang.UserDefinedNode.extend({

    NAME: "GraphLang.FlatBuffers.CommonParent",

    init:function(attr, setter, getter){
        this._super(attr, setter, getter);
        //size of symbol as defined in child node init(), used when loading older schematics with different stored node size
        this.fbSymbolWidth = this.getWidth();
        this.fbSymbolHeight = this.getHeight();
        if (!this.userData) this.userData = {};
        if (this.userData.fbSchemaName === undefined) this.userData.fbSchemaName = "";

    },

    applyAlpha: function(){
    },

    layerGet: function(name, attributes){
        if(this.svgNodes===null) return null;
        var result=null;
        this.svgNodes.some(function(shape){
            if(shape.data("name")===name){
                result=shape;
            }
            return result!==null;
        });
        return result;
    },

    layerAttr: function(name, attributes){
        if(this.svgNodes===null) return;

        this.svgNodes.forEach(function(shape){
            if(shape.data("name")===name){
                shape.attr(attributes);
            }
        });
    },

    layerShow: function(name, flag, duration){
        if(this.svgNodes===null) return;

        if(duration){
            this.svgNodes.forEach(function(node){
                if(node.data("name")===name){
                    if(flag){
                        node.attr({ opacity : 0 }).show().animate({ opacity : 1 }, duration);
                    }else{
                        node.animate({ opacity : 0 }, duration, function () { this.hide() });
                    }
                }
            });
        }else{
            this.svgNodes.forEach(function(node){
                if(node.data("name")===name){
                    if(flag){node.show();}
                    else{node.hide();}
                }
            });
        }
    },

    getParameterSettings: function(){
        return [];
    },

    /**
    * @method
    */
    addPort: function(port, locator){
        this._super(port, locator);
        return port;
    },

    /**
    * @method
    * Return an objects with all important attributes for XML or JSON serialization
    *
    * @returns {Object}
    */
    getPersistentAttributes : function(){
        var memento = this._super();

        memento.labels = [];
        this.children.each(function(i,e){
            var labelJSON = e.figure.getPersistentAttributes();
            labelJSON.locator=e.locator.NAME;
            memento.labels.push(labelJSON);
        });

        return memento;
    },

    /**
    * @method
    * Read all attributes from the serialized properties and transfer them into the shape.
    *
    * @param {Object} memento
    */
    setPersistentAttributes : function(memento){
        this._super(memento);

        // use node symbol size (older schematics stored different sizes which would stretch current shape)
        if (this.fbSymbolWidth && this.fbSymbolHeight) this.setDimension(this.fbSymbolWidth, this.fbSymbolHeight);
        if (!this.userData) this.userData = {};
        if (this.userData.fbSchemaName === undefined) this.userData.fbSchemaName = "";

        this.resetChildren();

        $.each(memento.labels || [], $.proxy(function(i,json){
            var figure =  eval("new "+json.type+"()");
            figure.attr(json);
            var locator =  eval("new "+json.locator+"()");
            this.add(figure, locator);
        },this));
    },

    symbolPicture: "",

    jsonDocument: [],

    /*************************************************************************************************************************************************************
     *    FlatBuffers helpers
     *************************************************************************************************************************************************************/

    /**
     *  @method fbTypePortName
     *  @description name of input port which wire defines datatype (Serialize: data_in, Deserialize: type_in)
     */
    fbTypePortName: "data_in",

    /**
     *  @method fbVariableName
     *  @param {String} prefix
     *  @returns {String} variable name unique for this node
     */
    fbVariableName: function(prefix){
        return prefix + "_" + this.getId().replaceAll('-', '_');
    },

    /**
     *  @method fbInputWire
     *  @param {String} portName
     *  @returns {draw2d.Connection|null} wire connected to input port
     */
    fbInputWire: function(portName){
        var port = this.getInputPort(portName);
        if (!port) return null;
        var connections = port.getConnections();
        if (connections.getSize() == 0) return null;
        return connections.first();
    },

    /**
     *  @method fbInputWireName
     *  @param {String} portName
     *  @returns {String|null} variable name of wire connected to input port or null when not connected
     */
    fbInputWireName: function(portName){
        var wire = this.fbInputWire(portName);
        return wire ? wire.getVariableName() : null;
    },

    /**
     *  @method fbAssignOutput
     *  @param {String} portName - output port name
     *  @param {String} valueStr - expression assigned to each connected wire
     *  @param {String} lineEnd - ";\n" for C++, "\n" for python
     */
    fbAssignOutput: function(portName, valueStr, lineEnd){
        var code = "";
        var port = this.getOutputPort(portName);
        if (!port) return code;
        port.getConnections().each(function(connectionIndex, connectionObj){
            code += connectionObj.getVariableName() + " = " + valueStr + lineEnd;
        });
        return code;
    },

    /**
     *  @method fbGetTypeDatatype
     *  @returns {String} datatype of wire connected to type defining port, empty when not connected
     */
    fbGetTypeDatatype: function(){
        var wire = this.fbInputWire(this.fbTypePortName);
        if (wire === null) return "";
        return GraphLang.Utils.FlatBuffers.getWireDatatype(wire);
    },

    /**
     *  @method fbGetSchema
     *  @returns {Object} {schema, descriptor, errors[]}, schema is null when type defining port is not connected
     */
    fbGetSchema: function(){
        var FB = GraphLang.Utils.FlatBuffers;
        var wire = this.fbInputWire(this.fbTypePortName);
        if (wire === null) return {schema: null, descriptor: null, errors: [`input "${this.fbTypePortName}" is not connected`]};

        var context = {canvas: this.getCanvas(), wire: wire, errors: []};
        var descriptor = FB.buildTypeDescriptor(FB.getWireDatatype(wire), context);
        var schemaName = (this.userData && this.userData.fbSchemaName) ? this.userData.fbSchemaName : FB.getDefaultSchemaName(descriptor);
        var schema = FB.buildSchema(descriptor, schemaName);
        return {schema: schema, descriptor: descriptor, errors: context.errors.concat(schema.errors)};
    },

    /**
     *  @method fbErrorCode
     *  @param {String[]} errors
     *  @param {String} commentPrefix - "//" or "#"
     *  @returns {String} error comment lines
     */
    fbErrorCode: function(errors, commentPrefix){
        var code = "";
        for (var errorMsg of errors) code += `${commentPrefix} ERROR: ${this.NAME}: ${errorMsg}\n`;
        return code;
    },

    /**
     *  @method fbPrepareTranslation
     *  @description resolve schema, register it for server (flatc) and add helper functions into translator
     *  @param {Object} funcParams - translator params (translatorObj)
     *  @param {String} language - "cpp" or "python"
     *  @returns {Object} {schema, descriptor, errors}
     */
    fbPrepareTranslation: function(funcParams, language){
        var FB = GraphLang.Utils.FlatBuffers;
        var info = this.fbGetSchema();
        if (info.schema === null || info.errors.length > 0) return info;

        var registerError = FB.registerSchema(info.schema);
        if (registerError) info.errors.push(registerError);

        var translatorObj = (funcParams && funcParams.translatorObj) ? funcParams.translatorObj : null;
        if (translatorObj){
            var functionInfo = {node_owner_id: null, node_owner_name: "", node_id: this.getId(), node_name: this.NAME};
            if (language === "cpp" && translatorObj.translateToCppCodeFunctionsArray){
                functionInfo.code = FB.getCppHelperCode(info.schema);
                translatorObj.translateToCppCodeFunctionsArray.push(functionInfo);
            }
            if (language === "python" && translatorObj.translateToPythonCodeFunctionsArray){
                functionInfo.code = FB.getPythonHelperCode(info.schema);
                translatorObj.translateToPythonCodeFunctionsArray.push(functionInfo);
            }
        }
        return info;
    },

    /**
     *  @description right click menu = UserDefinedNode menu + FlatBuffers items (own copy, prototype of UserDefinedNode is not modified)
     */
    contextMenuItems: $.extend({}, GraphLang.UserDefinedNode.prototype.contextMenuItems, {
        "fbSeparator": "--------------",
        "fbSetSchemaName": {name: "Set FlatBuffers schema name"},
        "fbShowSchema": {name: "Show FlatBuffers schema (.fbs)"},
        "fbGenerateOnServer": {name: "Generate FlatBuffers code on server (flatc)"},
    }),

    /**
     *  @method additionalContextMenuItemsHandlerPostHook
     *  @description called by UserDefinedNode context menu after item was clicked
     */
    additionalContextMenuItemsHandlerPostHook: function(emitter, key, options){
        switch(key){
        case "fbSetSchemaName":
            var newName = prompt("FlatBuffers schema name (empty = derived from datatype):", emitter.userData.fbSchemaName || "");
            if (newName !== null) emitter.userData.fbSchemaName = newName.trim() === "" ? "" : GraphLang.Utils.FlatBuffers.toTypeName(newName.trim());
            break;
        case "fbShowSchema":
            emitter.fbShowSchema();
            break;
        case "fbGenerateOnServer":
            emitter.fbGenerateOnServer();
            break;
        default:
            break;
        }
    },

    /**
     *  @method fbShowSchema
     *  @description show .fbs schema in alert window and copy it into clipboard
     *  @returns {String} schema text
     */
    fbShowSchema: function(){
        var info = this.fbGetSchema();
        var text = info.schema ? info.schema.fbs : "";
        if (info.errors.length > 0) text = "// ERRORS:\n// " + info.errors.join("\n// ") + "\n\n" + text;
        try{ navigator.clipboard.writeText(text); }catch(e){}
        alert(text);
        return text;
    },

    /**
     *  @method fbGenerateOnServer
     *  @description send schema to server (q=flatbufferCompileSchema), server writes .fbs into project folder and runs flatc (C++, Python)
     *  @returns {Promise<Object>} server response {status, errorMsg, message, files[], outputDir}
     */
    fbGenerateOnServer: async function(){
        var info = this.fbGetSchema();
        if (info.schema === null || info.errors.length > 0){
            alert("FlatBuffers schema cannot be generated:\n" + info.errors.join("\n"));
            return null;
        }
        var schemasHex = GraphLang.Utils.toHex(JSON.stringify([{name: info.schema.schemaName, fbs: info.schema.fbs}]));
        var url = new URL(window.location.href);
        var response = await GraphLang.Utils.serverAjaxPostSendReceive(
            ["q", "flatbufferCompileSchema"],
            ["projectId", url.searchParams.get("projectId"), "flatbufferSchemas", schemasHex]
        );
        var message = response.status == 1 ? "FlatBuffers code generated:\n" + (response.files || []).join("\n") : "ERROR:\n" + response.errorMsg;
        if (response.message) message += "\n\n" + response.message;
        alert(message);
        return response;
    },

    /*************************************************************************************************************************************************************
     *    TRANSLATE TO C/C++ code functions
     *************************************************************************************************************************************************************/

    translateToCppCodeImport: function(){
        var info = this.fbGetSchema();
        if (info.schema === null || info.errors.length > 0) return [];
        return GraphLang.Utils.FlatBuffers.getCppIncludes(info.schema);
    },

    /*************************************************************************************************************************************************************
     *    TRANSLATE TO Python code functions
     *************************************************************************************************************************************************************/

    translateToPythonCodeLibraries: function(){
        return ["flatbuffers"];
    },

    translateToPythonCodeImport: function(){
        var info = this.fbGetSchema();
        if (info.schema === null || info.errors.length > 0) return ["import flatbuffers"];
        return GraphLang.Utils.FlatBuffers.getPythonImports(info.schema);
    },

});
