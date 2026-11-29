/**
 *  @author LuboJ
 *  @description Deserialize FlatBuffers binary buffer back into GraphLang value (like LabVIEW Unflatten From String).
 *  Inputs:
 *      buffer_in - binary buffer (C++ std::string, Python bytes or str from ZeroMQ.recvString)
 *      type_in   - any wire, its datatype defines schema and datatype of data_out (ie. connect cluster constant)
 *  Outputs:
 *      data_out  - decoded value, same datatype as type_in wire
 *      valid_out - true when buffer was decoded (C++ buffer is checked by flatbuffers::Verifier)
 *  Same datatype on Serialize data_in and Deserialize type_in gives same schema, so they are compatible.
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 */
GraphLang.FlatBuffers.Deserialize = GraphLang.FlatBuffers.CommonParent.extend({

    NAME: "GraphLang.FlatBuffers.Deserialize",

    init:function(attr, setter, getter){
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        var nodeObj = this;
        // buffer_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F307F3");
        port.setName("buffer_in");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "std::string";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = true;

        // type_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("type_in");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "polymorphic";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = true;

        // data_out
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("data_out");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "polymorphic";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = undefined;
        port.getDatatype = function(){                                  //datatype of output is same as datatype of type_in wire
            var datatype = nodeObj.fbGetTypeDatatype();
            return datatype !== "" ? datatype : "polymorphic";
        };

        // valid_out
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 73.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#00B200");
        port.setName("valid_out");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "bool";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = undefined;

        this.persistPorts=false;
    },

    createShapeElement : function(){
        var shape = this._super();
        this.originalWidth = 100;
        this.originalHeight= 60;
        return shape;
    },

    createSet: function(){
        this.canvas.paper.setStart();

        // BoundingBox
        shape = this.canvas.paper.path("M0,0 L100,0 L100,60 L0,60");
        shape.attr({"stroke":"none","stroke-width":0,"fill":"none"});
        shape.data("name","BoundingBox");

        // Line
        shape = this.canvas.paper.path('M0,20L20,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M0,44L20,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M80,20L100,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M80,44L100,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle - byte
        shape = this.canvas.paper.path('M27,18L42,18L42,22L27,22Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle - byte
        shape = this.canvas.paper.path('M27,24L42,24L42,28L27,28Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F307F3","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle - byte
        shape = this.canvas.paper.path('M27,30L42,30L42,34L27,34Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle - byte
        shape = this.canvas.paper.path('M27,36L42,36L42,40L27,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F307F3","opacity":1});
        shape.data("name","Rectangle");

        // Line - arrow
        shape = this.canvas.paper.path('M46,29L56,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line - arrow head
        shape = this.canvas.paper.path('M52,25L56,29L52,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Rectangle - structured data
        shape = this.canvas.paper.path('M59,18L73,18L73,40L59,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#E8F6FC","opacity":1});
        shape.data("name","Rectangle");

        // Line
        shape = this.canvas.paper.path('M62,23L70,23');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#37B1DE","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M62,29L70,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#37B1DE","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M62,35L70,35');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#37B1DE","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'flatbuf');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"flatbuf","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'decode');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"decode","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    symbolPicture: "",

    jsonDocument: [],

    fbTypePortName: "type_in",

    /**
     *  @method getConnectedClusterDatatype
     *  @description used by UnbundleByName connected to data_out to find cluster definition (data_out has datatype of type_in wire)
     *  @returns {String}
     */
    getConnectedClusterDatatype: function(){
        return this.fbGetTypeDatatype();
    },

    /*************************************************************************************************************************************************************
     *    TRANSLATE TO C/C++ code functions
     *************************************************************************************************************************************************************/

    translateToCppCode: function(funcParams){
        var info = this.fbPrepareTranslation(funcParams, "cpp");
        var bufferWireName = this.fbInputWireName("buffer_in");
        if (bufferWireName === null) info.errors.push(`input "buffer_in" is not connected`);
        if (info.schema === null || info.errors.length > 0) return this.fbErrorCode(info.errors, "//");

        var schema = info.schema;
        var ns = schema.cppNamespace;
        var inputName = this.fbVariableName("fbInput");
        var dataName = this.fbVariableName("fbData");
        var validName = this.fbVariableName("fbValid");
        var verifierName = this.fbVariableName("fbVerifier");
        var objectName = this.fbVariableName("fbObject");

        var cCode = "";
        cCode += `std::string ${inputName} = ${bufferWireName};\n`;
        cCode += `${info.descriptor.cppType} ${dataName}{};\n`;
        cCode += `bool ${validName} = false;\n`;
        cCode += `{\n`;
        cCode += `    flatbuffers::Verifier ${verifierName}(reinterpret_cast<const uint8_t*>(${inputName}.data()), ${inputName}.size());\n`;
        cCode += `    if (${inputName}.size() > 0 && ${ns}::Verify${schema.rootTable}Buffer(${verifierName})){\n`;
        cCode += `        std::unique_ptr<${ns}::${schema.rootTable}T> ${objectName} = ${ns}::UnPack${schema.rootTable}(${inputName}.data());\n`;
        cCode += `        glfb_${schema.schemaName}_unpack_${schema.rootTable}(*${objectName}, ${dataName});\n`;
        cCode += `        ${validName} = true;\n`;
        cCode += `    }\n`;
        cCode += `}\n`;
        cCode += this.fbAssignOutput("data_out", dataName, ";\n");
        cCode += this.fbAssignOutput("valid_out", validName, ";\n");
        return cCode;
    },

    /*************************************************************************************************************************************************************
     *    TRANSLATE TO Python code functions
     *************************************************************************************************************************************************************/

    translateToPythonCode: function(funcParams){
        var FB = GraphLang.Utils.FlatBuffers;
        var info = this.fbPrepareTranslation(funcParams, "python");
        var bufferWireName = this.fbInputWireName("buffer_in");
        if (bufferWireName === null) info.errors.push(`input "buffer_in" is not connected`);
        if (info.schema === null || info.errors.length > 0) return this.fbErrorCode(info.errors, "#");

        var schema = info.schema;
        var moduleAlias = FB.getPythonModuleAlias(schema);
        var inputName = this.fbVariableName("fbInput");
        var dataName = this.fbVariableName("fbData");
        var validName = this.fbVariableName("fbValid");
        var defaultValue = FB.getPythonDefaultValue(info.descriptor);

        var pythonCode = "";
        pythonCode += `${inputName} = glfb_bytes(${bufferWireName})\n`;
        pythonCode += `${dataName} = ${defaultValue}\n`;
        pythonCode += `${validName} = False\n`;
        pythonCode += `try:\n`;
        pythonCode += `    if len(${inputName}) >= 8:\n`;
        pythonCode += `        ${dataName} = glfb_${schema.schemaName}_unpack_${schema.rootTable}(${moduleAlias}.${schema.rootTable}T.InitFromPackedBuf(${inputName}, 0))\n`;
        pythonCode += `        ${validName} = True\n`;
        pythonCode += `except Exception:\n`;
        pythonCode += `    ${dataName} = ${defaultValue}\n`;
        pythonCode += this.fbAssignOutput("data_out", dataName, "\n");
        pythonCode += this.fbAssignOutput("valid_out", validName, "\n");
        return pythonCode;
    },
});
