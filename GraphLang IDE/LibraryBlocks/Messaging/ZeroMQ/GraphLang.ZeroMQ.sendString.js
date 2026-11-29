/**
 *  @author LuboJ
 *  @description Send string through ZeroMQ socket, optionally with topic.
 *  When topic is connected message is sent as 2 frames [topic, data] (PUB/SUB topic filtering, UI subscribes to topics it shows),
 *  otherwise as single frame [data].
 *  C++: socket->send(zmq::buffer(topic), zmq::send_flags::sndmore); socket->send(zmq::buffer(data), zmq::send_flags::none)
 *  Python: socket.send_multipart([topic, data]) / socket.send_string(data)
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format),
 *  translation helpers are in GraphLang.ZeroMQ.CommonParent.
 */
GraphLang.ZeroMQ.sendString = GraphLang.ZeroMQ.CommonParent.extend({

    NAME: "GraphLang.ZeroMQ.sendString",

    init:function(attr, setter, getter){
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // socket_ref_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 20.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#4DFAFF");
        port.setName("socket_ref_in");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "zmq::socket_t*";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = undefined;

        // topic_str_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 40.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F307F3");
        port.setName("topic_str_in");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = undefined;

        // data_str_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 60.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F307F3");
        port.setName("data_str_in");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = undefined;

        // error_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 80.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3EC24");
        port.setName("error_in");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = undefined;

        // socket_ref_out
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 20.0));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#4DFAFF");
        port.setName("socket_ref_out");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "zmq::socket_t*";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = undefined;

        // error_out
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 80.0));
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
        shape = this.canvas.paper.path('M0,12L20,12');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M0,24L20,24');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M0,36L20,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M0,48L20,48');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M80,12L100,12');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M80,48L100,48');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Label
        shape = this.canvas.paper.text(0,0,'abc');
        shape.attr({"x":44,"y":29,"text-anchor":"middle","text":"abc","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Line
        shape = this.canvas.paper.path('M56,29L72,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M68,25L72,29L68,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'zeroMQ');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"zeroMQ","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'sendStr');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"sendStr","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    symbolPicture: "data:image/png;base64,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",

    jsonDocument: [],


    translateToCppCodeImport: function(){
        return ["#include <zmq.hpp>\n", "#include <string>"];
    },

    translateToCppCode: function(){
        let socketWireName = this.zmqInputWireName("socket_ref_in");
        let dataWireName = this.zmqInputWireName("data_str_in");
        if (socketWireName === null || dataWireName === null) return "//ERROR: GraphLang.ZeroMQ.sendString inputs socket and data must be connected\n";
        let topicWireName = this.zmqInputWireName("topic_str_in");

        let cCode = "";
        if (topicWireName !== null) cCode += `${socketWireName}->send(zmq::buffer(std::string(${topicWireName})), zmq::send_flags::sndmore);\n`;
        cCode += `${socketWireName}->send(zmq::buffer(std::string(${dataWireName})), zmq::send_flags::none);\n`;
        cCode += this.zmqAssignOutput("socket_ref_out", socketWireName, ";\n");
        cCode += this.zmqErrorPassThrough(";\n", "0");
        return cCode;
    },

    translateToPythonCode: function(){
        let socketWireName = this.zmqInputWireName("socket_ref_in");
        let dataWireName = this.zmqInputWireName("data_str_in");
        if (socketWireName === null || dataWireName === null) return "# ERROR: GraphLang.ZeroMQ.sendString inputs socket and data must be connected\n";
        let topicWireName = this.zmqInputWireName("topic_str_in");

        let pythonCode = "";
        if (topicWireName !== null) pythonCode += `${socketWireName}.send_multipart([str(${topicWireName}).encode("utf-8"), str(${dataWireName}).encode("utf-8")])\n`;
        else pythonCode += `${socketWireName}.send_string(str(${dataWireName}))\n`;
        pythonCode += this.zmqAssignOutput("socket_ref_out", socketWireName, "\n");
        pythonCode += this.zmqErrorPassThrough("\n", "None");
        return pythonCode;
    },
});
