/**
 *  @author LuboJ
 *  @description Close ZeroMQ socket (linger 0, pending messages are dropped). Close all sockets before context term.
 *  C++: socket->set(zmq::sockopt::linger, 0); socket->close(), Python: socket.close(linger=0)
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format),
 *  translation helpers are in GraphLang.ZeroMQ.CommonParent.
 */
GraphLang.ZeroMQ.close = GraphLang.ZeroMQ.CommonParent.extend({

    NAME: "GraphLang.ZeroMQ.close",

    init:function(attr, setter, getter){
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // socket_ref_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#4DFAFF");
        port.setName("socket_ref_in");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "zmq::socket_t*";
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

        // Line
        shape = this.canvas.paper.path('M40,19L60,39');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M60,19L40,39');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'zeroMQ');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"zeroMQ","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'close');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"close","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    symbolPicture: "data:image/png;base64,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",

    jsonDocument: [],


    translateToCppCode: function(){
        let socketWireName = this.zmqInputWireName("socket_ref_in");
        if (socketWireName === null) return "//ERROR: GraphLang.ZeroMQ.close input socket must be connected\n";

        let cCode = "";
        cCode += `${socketWireName}->set(zmq::sockopt::linger, 0);\n`;
        cCode += `${socketWireName}->close();\n`;
        cCode += this.zmqErrorPassThrough(";\n", "0");
        return cCode;
    },

    translateToPythonCode: function(){
        let socketWireName = this.zmqInputWireName("socket_ref_in");
        if (socketWireName === null) return "# ERROR: GraphLang.ZeroMQ.close input socket must be connected\n";

        let pythonCode = "";
        pythonCode += `${socketWireName}.close(linger=0)\n`;
        pythonCode += this.zmqErrorPassThrough("\n", "None");
        return pythonCode;
    },
});
