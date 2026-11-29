/**
 *  @author LuboJ
 *  @description Connect ZeroMQ socket to endpoint, ie. "tcp://localhost:5556" (client side, bind is server side).
 *  C++: socket->connect(endpoint), Python: socket.connect(endpoint). Socket is passed through to socket_ref_out so next node runs after connect.
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format),
 *  translation helpers are in GraphLang.ZeroMQ.CommonParent.
 */
GraphLang.ZeroMQ.connect = GraphLang.ZeroMQ.CommonParent.extend({

    NAME: "GraphLang.ZeroMQ.connect",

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

        // connect_str_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F307F3");
        port.setName("connect_str_in");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "string";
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

        // socket_ref_out
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#4DFAFF");
        port.setName("socket_ref_out");
        port.setMaxFanOut(20);

        if (!port.userData) port.userData = {}
        port.userData.datatype = "zmq::socket_t*";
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
        shape = this.canvas.paper.path('M0,32L20,32');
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

        // Line
        shape = this.canvas.paper.path('M30,29L52,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M48,25L52,29L48,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":7,"ry":7,"cx":62,"cy":29,"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Circle");

        // Label
        shape = this.canvas.paper.text(0,0,'zeroMQ');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"zeroMQ","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'connect');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"connect","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AeydB7hUxRXHz1UQEJBioUpJEBBE0QBijAakKD6akWIiJIB+CrERkQCi5otKkaLEEkENGBH4lGKJShVEjLEgENBIk6KAYEFQenkv8xveXe7Wd9/uvrK7B3buzJ05c2bmv/e/Z9q7c4roP0VAESi2CChBi+1XoxVTBESUoPoUKALFGAElaDH+crRqioAStOieAS1ZEcgTASVonhCpgCJQdAgoQYsOey1ZEcgTgbQmaNOmTXPUpT8GeT7lKSyQ1gRN4e9Fq16wCKSM9owg6MqVK0Vd+mGQMixLoKIZQdAE8NGsikCRIqAELVL4tXBFIDYCStDY+GiqIlCkCKQhQYsUTy1cEUgqAkrQpMKpyhSB5CKgBE0unqpNEUgqAkrQpMKpyhSB5CKgBE0unhmuTZufbASUoMlGtJjpY4PGmWeeKWXKlJH27dvLvn37otbw/fffl/Lly1vZ8ePHh8nl5OTIxx9/LL1795azzjrLyqH3F7/4hUybNk0OHjwYlkcjEkNACZoYfimV+5NPPpENGzZErfP8+fPl2LFjEdMh35AhQ+TKK6+Ud955R2699VaZPn26TJgwQUqWLCk333yzXHbZZbJ27dqI+TUyPgSUoPHhlnK5KlasKEeOHJEPPvggYt337NkjixYtkrJly4alQ1rI+cQTT1girl+/XkaMGCHXXXedJep//vMfmTlzpnz11VfSvXt3+fLLL8N0aER8CChB48Mt5XJdeumlcuGFF8qCBQvk0KFDYfVft26dta6/+93vwtI+/PBD+ec//ylt2rSRUaNG2a6teP45jiMdO3aUJ598UjZu3CiPPfaY0B32iGgwTgT8EzTOAjIhG907xmLRnHfsx4P73nvvya9//Wv7oJPnoosukldffTXooXbHjnQj+/TpY2Vr1aoly5Yts5AePXpUpk6dKg0aNLBp6EEnuinDCnkujBlbtmwpkG3Lli2elBPBhQsXSs2aNeWSSy45EZF7RRfkpLw777xTypUrl5sS7nXo0MHmf+WVVyRSGeE5NCYvBJSgeSHkI90dj0Em1/FQX3DBBTb3NddcY7uOPOyPP/64tGvXTr7++msZN26cPP3005Zgv/3tbyNannvuucdapWeffVZuueUWadiwoUCWgQMH2vs6depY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",

    jsonDocument: [],


    translateToCppCode: function(){
        let socketWireName = this.zmqInputWireName("socket_ref_in");
        let endpointWireName = this.zmqInputWireName("connect_str_in");
        if (socketWireName === null || endpointWireName === null) return "//ERROR: GraphLang.ZeroMQ.connect inputs socket and endpoint must be connected\n";

        let cCode = "";
        cCode += `${socketWireName}->connect(${endpointWireName});\n`;
        cCode += this.zmqAssignOutput("socket_ref_out", socketWireName, ";\n");
        cCode += this.zmqErrorPassThrough(";\n", "0");
        return cCode;
    },

    translateToPythonCode: function(){
        let socketWireName = this.zmqInputWireName("socket_ref_in");
        let endpointWireName = this.zmqInputWireName("connect_str_in");
        if (socketWireName === null || endpointWireName === null) return "# ERROR: GraphLang.ZeroMQ.connect inputs socket and endpoint must be connected\n";

        let pythonCode = "";
        pythonCode += `${socketWireName}.connect(str(${endpointWireName}))\n`;
        pythonCode += this.zmqAssignOutput("socket_ref_out", socketWireName, "\n");
        pythonCode += this.zmqErrorPassThrough("\n", "None");
        return pythonCode;
    },
});
