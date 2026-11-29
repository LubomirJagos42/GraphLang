/**
 *  @author LuboJ
 *  @description Subscribe SUB socket to topic (message prefix). Not connected or empty topic subscribes to all messages.
 *  C++: socket->set(zmq::sockopt::subscribe, topic), Python: socket.setsockopt_string(zmq.SUBSCRIBE, topic)
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format),
 *  translation helpers are in GraphLang.ZeroMQ.CommonParent.
 */
GraphLang.ZeroMQ.subscribe = GraphLang.ZeroMQ.CommonParent.extend({

    NAME: "GraphLang.ZeroMQ.subscribe",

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

        // topic_str_in
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F307F3");
        port.setName("topic_str_in");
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

        // Rectangle
        shape = this.canvas.paper.path('M36,17L64,17L54,29L54,40L46,40L46,29Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F3DE22","opacity":1});
        shape.data("name","Rectangle");

        // Label
        shape = this.canvas.paper.text(0,0,'zeroMQ');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"zeroMQ","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'subscribe');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"subscribe","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    symbolPicture: "data:image/png;base64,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3l2+/vprW4YD5aZNmyannXaa1Vm4HDKEV199VW6//fYQMXJycqRSpUpk+QoLFy6UM888U5599lmhTgr99NNPtu+0GfKS5sLixYvlhBNOkIcffliQc+m0vWfPnnLWWWeJGcG55FQ8B05M18mYBHVC6XTG6hDo0xVXXCFYKCzq//73PznkkENIljlz5sijjz5q40Eedu7cKTNnzoyoEqLeddddsmDBApuPbFZWlvzyyy/ieZ4888wzgpXBcj/33HNSocLuW3fffffJp59+astwoNw999xjrSvX0cK9995rSR4pv/CL67zzzpOjjjoqkmjENPqwYsWKiHlY4gcffFBoJwK8TG6++WaJJo8ML6pbb7019MIgLUVC0ojp+rf7LrurDDhPnz491MtDDz1UatWqZa9ZNuChtRfmMGXKFEsOEw30V6NGDRk3bpwl288//yz3339/iGzr16+X559/3tZH3scff2zjDPeaNGkilStXlooVKwrW8ZJLLrF5WOXXXnvNxjksWbJEJk6cSNSGyy67zFofiM3Quk6dOjadchA9mhWlHJaOlxfTAdpgC/o8QOpFixbJli1b7AuEYbIrOmnSJFm+fLm95GUJabmgbbSRtvIyevzxx0PYzJo1K/TyQraMw1iv0Ja8ZLUn4wi69957h7DE+jRu3NjOfT7//HM5//zz7Vuah5K3NuuWIeGAIoMGDbJDXMjG/PPOO++UG264IaQ9Oztbfv/9d0tG9/LgIf/LX/5ih4FPP/20fP/993b4SDsJzH+dgo8++kggOtfNmzeXYcOG2bkkxGbufNVVV9khI6QbPny4tc7IhgeI0rt3bzt/DE/3G6deyAW25kGWI4880o4A0IuO3377TXiR8HJgXksagWH12WefbV9C4HPttdfa6QZ5vFA++eQTomUezHD7RrdXNtmNST+CxkHs3HPPDb2VEcVSMfdhDrjPPvvYeV0kJwqyiQasUJs2bQqo4QE+44wzQmkrV660jhQcNDiCQhkmwjD8lltuEZxZBxxwgOA8YohuskK/efPmheKtW7cW5FwCdUHYf//739YKh7+snAznww8/3DpriJckFK4XHTh/0EucgAXFGWf8HFza8M9//tM6pcCJwGiD+bDNNAeGzuaUUb+MIyiWCELyho50pxly4US57bbbQg6OSHIlSYMgbu4YXj6SAwbZAQMGyKWXXhouGopjOXEeMTR/4403QunOKUMCetFDvDgBa1uScq6OSPWiD71ORs/+EMg4gvKg9OjRw3pFmQsec8wxEZFiKImzKGJmhESWNSIkF0himAaxCiSaC+cwMdECPywcnt1ly5ZZa1mvXr0C+VxASCzPunXruLRDYxsxByxUNN0mO+oPa+eG11GFYmREqpfhbDyMcMyBT7TAPYlRbVpmZRxB3V1k/sdyBw4K5kRz584V5jwunweK5QJ3HX428w/r/HBpPFAslbjraGfIghcX3U6G+HvvvecurSd5r732Cl0TadiwoQw0yzMsA5n5j+BkYY2QPALDYtKJH3bYYZxswEnz66+/2rg74FDCYcMo4rvvvhPqd3lBnXFuoTtcH/Nmlk1c2hFHHCHVqlWz+5NdGi9EXjjuWs/i8w+20wQpliywmMxvCM7byYPCeiPzM+airrtYMBd3SzBcsyQwfvx4OwTGWlAO4pEXLyDLRgDK8TA+9thjdlOAK3fSSSfZzROzZ88W5mC08+CDD5acnBwrwtyUHT1YG/JJrFq1qp27EWfe6pwxOGJYuoGkEJE5HERnDZZNARdddJGQR7lAQr4S5sVXXnml8IKjXuabOMKc86p+/fqCI4mhMO3NLyZ4zgcPHmzn4FhbPO6MGsCAvjL9cLKZcs4oC4pX9q9//Wvo3jI0xFvLwwBZsKI8VAggC1mIExj28ZAQJ1CWXTL777+/DBkyhCRfgfVOlnMoR3kIRBqF2TqHVSeOM4n5MnEcKRDLDWNZO3zzzTdDVvzEE0+Ugw46CFH74LPRwl6YA06WBg0aWLK3bdtWeLmYZPsDC/ppLwI+4NCiD2CGFxecXRVXX311qL1sXAh3HoEl2DDE7ty5s6xfv94W69ixo93MYS8y6JBRBOW+sv3sb3/7G1H7sJ588sl2LRSysL7IA4EjB8sW/uAwJOvWrZstF+nAEg1v+kh5Lo2HtUWLFu6ywBmnVVZWlmAtyeAB/de//iWuDRANElIHROZBRg7LzvZE0rnGKj3wwAPCkgrX0QIvAnZTRctPJB1C0p9IOmgXu4PwBZCPl/mpp54qMNQlPTyAQXgfw/PSPZ5xBOXBGTVqlN3Rwx5Yrt1NZmjIOiF/s9nZvL1dOmfkGJqy5siwizSIjPVieNu3b9+Ia4rIuYC1YhiHDiwy6eg455xzhDU+rAlpLiDD3Bbi8pC6dM7szWVHDnNo5EhzgaE59bz44oshgpNHHxgVkAcpmIeTHnRgkwP9wepRJ/rBjH6/8sorQvtIc4FpB/PTO+64Q5Bz6ZCXNOamhfvoZNL9nHEE5Yby9j7llFOEYSI7VnDyENjvyiZxli6QKxywUlhgnDXIM49kroguHjLmuKQzV8ICUv7oo4+2O5JIZ+7XpEkTu4mc+SFp6Jg6daqEO3co5wJ14nVmfRN5F7766ivh4cXyO9nwM0sa7DYKL0df3333XYE45IfL4yF1uomH57k4c18nQ1+w5C6PMi6vV69etj+8CKiTdDADO/rjyoSf6QcvHOSQJ+BYIo28cNlMivsmaCaBon1VBFIFASVoqtwJbYciEAEBJWgEUDRJEUgVBJSgqXIntB2KQAQElKARQEm1JG1P5iKgBM3ce689LwcIKEHLwU3SJmYuAkrQzL332vNygEBGEJTNAhqOlnTDoDT4VdZ1ZARByxpkrV8RKCkCaU3Q7OzS/Xcjtb6ywbukD395KJfWBC0PN0DbqAjEQkAJGgsdzVMEyhiBTCZoGUOv1SsC8RFQgsbHSCUUgTJDQAlaZtBrxYpAfASUoPExUglFoMwQ+H8AAAD//8Rt9qUAAAAGSURBVAMA6EduPXNqk8QAAAAASUVORK5CYII=",

    jsonDocument: [],


    translateToCppCode: function(){
        let socketWireName = this.zmqInputWireName("socket_ref_in");
        if (socketWireName === null) return "//ERROR: GraphLang.ZeroMQ.subscribe input socket must be connected\n";
        let topicWireName = this.zmqInputWireName("topic_str_in");

        let cCode = "";
        cCode += `${socketWireName}->set(zmq::sockopt::subscribe, ${topicWireName !== null ? topicWireName : '""'});\n`;
        cCode += this.zmqAssignOutput("socket_ref_out", socketWireName, ";\n");
        cCode += this.zmqErrorPassThrough(";\n", "0");
        return cCode;
    },

    translateToPythonCode: function(){
        let socketWireName = this.zmqInputWireName("socket_ref_in");
        if (socketWireName === null) return "# ERROR: GraphLang.ZeroMQ.subscribe input socket must be connected\n";
        let topicWireName = this.zmqInputWireName("topic_str_in");

        let pythonCode = "";
        pythonCode += `${socketWireName}.setsockopt_string(zmq.SUBSCRIBE, ${topicWireName !== null ? "str(" + topicWireName + ")" : '""'})\n`;
        pythonCode += this.zmqAssignOutput("socket_ref_out", socketWireName, "\n");
        pythonCode += this.zmqErrorPassThrough("\n", "None");
        return pythonCode;
    },
});
