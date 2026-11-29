/**
 *  @author LuboJ
 *  @description Serialize any wire into FlatBuffers binary buffer (ie. to send it by ZeroMQ to GUI).
 *  Input data_in accepts any wire: scalar, std::string, std::vector<T> (also nested), std::complex<T>, cluster (also nested).
 *  FlatBuffers schema (.fbs) is generated from wire datatype, server compiles it by flatc (C++ and Python object API).
 *      C++:    std::string with binary content (works with GraphLang.ZeroMQ.Message, string is binary safe)
 *      Python: bytes (GraphLang.ZeroMQ.Message passes bytes without change)
 *  Right click: set schema name, show schema, generate code on server for GUI application.
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 */
GraphLang.FlatBuffers.Serialize = GraphLang.FlatBuffers.CommonParent.extend({

    NAME: "GraphLang.FlatBuffers.Serialize",

    init:function(attr, setter, getter){
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // data_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 50));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("data_in");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "polymorphic";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = true;

        // buffer_out
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 50));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#F307F3");
        port.setName("buffer_out");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "std::string";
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
        shape = this.canvas.paper.path('M0,30L20,30');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M80,30L100,30');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle - structured data
        shape = this.canvas.paper.path('M27,18L41,18L41,40L27,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#E8F6FC","opacity":1});
        shape.data("name","Rectangle");

        // Line
        shape = this.canvas.paper.path('M30,23L38,23');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#37B1DE","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M30,29L38,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#37B1DE","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M30,35L38,35');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#37B1DE","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line - arrow
        shape = this.canvas.paper.path('M44,29L54,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line - arrow head
        shape = this.canvas.paper.path('M50,25L54,29L50,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Rectangle - byte
        shape = this.canvas.paper.path('M58,18L73,18L73,22L58,22Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle - byte
        shape = this.canvas.paper.path('M58,24L73,24L73,28L58,28Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F307F3","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle - byte
        shape = this.canvas.paper.path('M58,30L73,30L73,34L58,34Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle - byte
        shape = this.canvas.paper.path('M58,36L73,36L73,40L58,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F307F3","opacity":1});
        shape.data("name","Rectangle");

        // Label
        shape = this.canvas.paper.text(0,0,'flatbuf');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"flatbuf","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'encode');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"encode","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    symbolPicture: "",

    jsonDocument: [],

    fbTypePortName: "data_in",

    /*************************************************************************************************************************************************************
     *    TRANSLATE TO C/C++ code functions
     *************************************************************************************************************************************************************/

    translateToCppCode: function(funcParams){
        var info = this.fbPrepareTranslation(funcParams, "cpp");
        if (info.schema === null || info.errors.length > 0) return this.fbErrorCode(info.errors, "//");

        var schema = info.schema;
        var dataWireName = this.fbInputWireName("data_in");
        var builderName = this.fbVariableName("fbBuilder");
        var objectName = this.fbVariableName("fbObject");
        var bufferName = this.fbVariableName("fbBuffer");

        var cCode = "";
        cCode += `flatbuffers::FlatBufferBuilder ${builderName};\n`;
        cCode += `${schema.cppNamespace}::${schema.rootTable}T ${objectName};\n`;
        cCode += `glfb_${schema.schemaName}_pack_${schema.rootTable}(${dataWireName}, ${objectName});\n`;
        cCode += `${builderName}.Finish(${schema.cppNamespace}::${schema.rootTable}::Pack(${builderName}, &${objectName}));\n`;
        cCode += `std::string ${bufferName}(reinterpret_cast<const char*>(${builderName}.GetBufferPointer()), ${builderName}.GetSize());\n`;
        cCode += this.fbAssignOutput("buffer_out", bufferName, ";\n");
        return cCode;
    },

    /*************************************************************************************************************************************************************
     *    TRANSLATE TO Python code functions
     *************************************************************************************************************************************************************/

    translateToPythonCode: function(funcParams){
        var info = this.fbPrepareTranslation(funcParams, "python");
        if (info.schema === null || info.errors.length > 0) return this.fbErrorCode(info.errors, "#");

        var schema = info.schema;
        var dataWireName = this.fbInputWireName("data_in");
        var builderName = this.fbVariableName("fbBuilder");
        var bufferName = this.fbVariableName("fbBuffer");

        var pythonCode = "";
        pythonCode += `${builderName} = flatbuffers.Builder(1024)\n`;
        pythonCode += `${builderName}.Finish(glfb_${schema.schemaName}_pack_${schema.rootTable}(${dataWireName}).Pack(${builderName}))\n`;
        pythonCode += `${bufferName} = bytes(${builderName}.Output())\n`;
        pythonCode += this.fbAssignOutput("buffer_out", bufferName, "\n");
        return pythonCode;
    },
});
