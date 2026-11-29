/**
 *  @author LuboJ
 *  @description Terminate ZeroMQ context (all its sockets must be closed before, otherwise it waits).
 *  C++: context->close(), Python: context.term()
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format),
 *  translation helpers are in GraphLang.ZeroMQ.CommonParent.
 */
GraphLang.ZeroMQ.term = GraphLang.ZeroMQ.CommonParent.extend({

    NAME: "GraphLang.ZeroMQ.term",

    init:function(attr, setter, getter){
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // context_ref_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#16F3EC");
        port.setName("context_ref_in");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "zmq::context_t*";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = undefined;

        // error_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3EC24");
        port.setName("error_in");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = undefined;

        // error_out
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 73.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#F3DE22");
        port.setName("error_out");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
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
        shape = this.canvas.paper.path('M80,44L100,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":11,"ry":11,"cx":50,"cy":29,"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Circle");

        // Line
        shape = this.canvas.paper.path('M43,22L57,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M57,22L43,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'zeroMQ');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"zeroMQ","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'term');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"term","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    symbolPicture: "data:image/png;base64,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",

    jsonDocument: [],


    translateToCppCode: function(){
        let contextWireName = this.zmqInputWireName("context_ref_in");
        if (contextWireName === null) return "//ERROR: GraphLang.ZeroMQ.term input context must be connected\n";

        let cCode = "";
        cCode += `${contextWireName}->close();\n`;
        cCode += this.zmqErrorPassThrough(";\n", "0");
        return cCode;
    },

    translateToPythonCode: function(){
        let contextWireName = this.zmqInputWireName("context_ref_in");
        if (contextWireName === null) return "# ERROR: GraphLang.ZeroMQ.term input context must be connected\n";

        let pythonCode = "";
        pythonCode += `${contextWireName}.term()\n`;
        pythonCode += this.zmqErrorPassThrough("\n", "None");
        return pythonCode;
    },
});
