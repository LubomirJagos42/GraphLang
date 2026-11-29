/**
 *  @author LuboJ
 *  @description Receive string message from ZeroMQ socket (all frames of multipart message are read).
 *  2+ frames: topic = first frame, data = last frame; 1 frame: topic = "", data = frame.
 *  timeout_ms: -1 or not connected = wait forever, 0 = do not wait, >0 = wait max ms; received = false when nothing came.
 *  C++: socket->set(zmq::sockopt::rcvtimeo, t); socket->recv(msg), Python: socket.setsockopt(zmq.RCVTIMEO, t); socket.recv_multipart()
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format),
 *  translation helpers are in GraphLang.ZeroMQ.CommonParent.
 */
GraphLang.ZeroMQ.recvString = GraphLang.ZeroMQ.CommonParent.extend({

    NAME: "GraphLang.ZeroMQ.recvString",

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

        // timeout_ms_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 40.0));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#3769DE");
        port.setName("timeout_ms_in");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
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

        // data_str_out
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 20.0));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#F307F3");
        port.setName("data_str_out");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = undefined;

        // topic_str_out
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 40.0));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#F307F3");
        port.setName("topic_str_out");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
        port.userData.allowMultipleConnections = undefined;
        port.userData.connectionMandatory = undefined;

        // received_out
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 60.0));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#2EB82E");
        port.setName("received_out");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "bool";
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
        shape = this.canvas.paper.path('M0,48L20,48');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M80,12L100,12');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M80,24L100,24');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M80,36L100,36');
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

        // Line
        shape = this.canvas.paper.path('M28,29L44,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M40,25L44,29L40,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'abc');
        shape.attr({"x":57,"y":29,"text-anchor":"middle","text":"abc","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'zeroMQ');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"zeroMQ","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'recvStr');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"recvStr","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    symbolPicture: "data:image/png;base64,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",

    jsonDocument: [],


    translateToCppCodeImport: function(){
        return ["#include <zmq.hpp>\n", "#include <string>", "#include <vector>"];
    },

    translateToCppCode: function(){
        let socketWireName = this.zmqInputWireName("socket_ref_in");
        if (socketWireName === null) return "//ERROR: GraphLang.ZeroMQ.recvString input socket must be connected\n";
        let timeoutWireName = this.zmqInputWireName("timeout_ms_in");

        let dataVariableName = this.zmqVariableName("zmqRecvData");
        let topicVariableName = this.zmqVariableName("zmqRecvTopic");
        let receivedVariableName = this.zmqVariableName("zmqRecvOk");
        let partsVariableName = this.zmqVariableName("zmqRecvParts");
        let messageVariableName = this.zmqVariableName("zmqRecvMessage");

        let cCode = "";
        cCode += `std::string ${dataVariableName} = "";\n`;
        cCode += `std::string ${topicVariableName} = "";\n`;
        cCode += `bool ${receivedVariableName} = false;\n`;
        cCode += `{\n`;
        cCode += `    ${socketWireName}->set(zmq::sockopt::rcvtimeo, ${timeoutWireName !== null ? "(int)" + timeoutWireName : "-1"});\n`;
        cCode += `    std::vector<std::string> ${partsVariableName};\n`;
        cCode += `    zmq::message_t ${messageVariableName};\n`;
        cCode += `    if (${socketWireName}->recv(${messageVariableName}, zmq::recv_flags::none)){\n`;
        cCode += `        ${partsVariableName}.push_back(${messageVariableName}.to_string());\n`;
        cCode += `        while (${messageVariableName}.more() && ${socketWireName}->recv(${messageVariableName}, zmq::recv_flags::none)) ${partsVariableName}.push_back(${messageVariableName}.to_string());\n`;
        cCode += `    }\n`;
        cCode += `    ${receivedVariableName} = !${partsVariableName}.empty();\n`;
        cCode += `    if (${partsVariableName}.size() >= 2) ${topicVariableName} = ${partsVariableName}.front();\n`;
        cCode += `    if (!${partsVariableName}.empty()) ${dataVariableName} = ${partsVariableName}.back();\n`;
        cCode += `}\n`;
        cCode += this.zmqAssignOutput("data_str_out", dataVariableName, ";\n");
        cCode += this.zmqAssignOutput("topic_str_out", topicVariableName, ";\n");
        cCode += this.zmqAssignOutput("received_out", receivedVariableName, ";\n");
        cCode += this.zmqErrorPassThrough(";\n", "0");
        return cCode;
    },

    translateToPythonCode: function(){
        let socketWireName = this.zmqInputWireName("socket_ref_in");
        if (socketWireName === null) return "# ERROR: GraphLang.ZeroMQ.recvString input socket must be connected\n";
        let timeoutWireName = this.zmqInputWireName("timeout_ms_in");

        let dataVariableName = this.zmqVariableName("zmqRecvData");
        let topicVariableName = this.zmqVariableName("zmqRecvTopic");
        let receivedVariableName = this.zmqVariableName("zmqRecvOk");
        let partsVariableName = this.zmqVariableName("zmqRecvParts");

        let pythonCode = "";
        pythonCode += `${socketWireName}.setsockopt(zmq.RCVTIMEO, ${timeoutWireName !== null ? "int(" + timeoutWireName + ")" : "-1"})\n`;
        pythonCode += `try:\n`;
        pythonCode += `    ${partsVariableName} = ${socketWireName}.recv_multipart()\n`;
        pythonCode += `except zmq.Again:\n`;
        pythonCode += `    ${partsVariableName} = []\n`;
        pythonCode += `${receivedVariableName} = len(${partsVariableName}) > 0\n`;
        //surrogateescape keeps binary data (ie. FlatBuffers buffer) lossless, GraphLang.FlatBuffers.Deserialize encodes it back to bytes
        pythonCode += `${topicVariableName} = ${partsVariableName}[0].decode("utf-8", "surrogateescape") if len(${partsVariableName}) >= 2 else ""\n`;
        pythonCode += `${dataVariableName} = ${partsVariableName}[-1].decode("utf-8", "surrogateescape") if len(${partsVariableName}) > 0 else ""\n`;
        pythonCode += this.zmqAssignOutput("data_str_out", dataVariableName, "\n");
        pythonCode += this.zmqAssignOutput("topic_str_out", topicVariableName, "\n");
        pythonCode += this.zmqAssignOutput("received_out", receivedVariableName, "\n");
        pythonCode += this.zmqErrorPassThrough("\n", "None");
        return pythonCode;
    },
});
