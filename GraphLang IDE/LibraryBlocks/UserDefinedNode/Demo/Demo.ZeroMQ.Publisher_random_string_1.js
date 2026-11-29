/**
 *  @author LuboJ
 *  @description Demo: backend publishes data for decoupled UI over ZeroMQ (PUB socket bound to tcp://*:5556).
 *  Every second sends 2-frame messages [topic, data]: "random" -> Math.Double.Random(0,100) -> to_string, "text" -> "Hello from GraphLang".
 *  Nodes: ZeroMQ Context -> Socket(PUB) -> bind, WhileLayer with 2x ZeroMQ.sendString chained by socket/error wires, waitUntilNextMs pacing.
 *  UI side example: Demo.ZeroMQ.Publisher_random_string_1.client.py (SUB socket, stored next to this file).
 */
Demo.ZeroMQ.Publisher_random_string_1 = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.ZeroMQ.Publisher_random_string_1',
init: function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        this.persistPorts=false;
    },
createShapeElement: function()
    {
        var shape = this._super();
        this.originalWidth = 100;
        this.originalHeight= 60;
        return shape;
    },
createSet: function()
    {
        this.canvas.paper.setStart();

        // BoundingBox
        shape = this.canvas.paper.path("M0,0 L100,0 L100,60 L0,60");
        shape.attr({"stroke":"none","stroke-width":0,"fill":"none"});
        shape.data("name","BoundingBox");

        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":4,"ry":4,"cx":36,"cy":29,"stroke":"#303030","stroke-width":2,"fill":"#F3DE22","opacity":1});
        shape.data("name","Circle");

        // Line
        shape = this.canvas.paper.path('M42,29L60,19');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M42,29L64,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M42,29L60,39');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M60,25L64,29L60,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'Demo');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Demo","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'publish');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"publish","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },
applyAlpha: function()
    {
    },
layerGet: function(name, attributes)
    {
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
layerAttr: function(name, attributes)
    {
        if(this.svgNodes===null) return;

        this.svgNodes.forEach(function(shape){
            if(shape.data("name")===name){
                shape.attr(attributes);
            }
        });
    },
layerShow: function(name, flag, duration)
    {
        if(this.svgNodes===null) return;

        if(duration){
            this.svgNodes.forEach(function(node){
                if(node.data("name")===name){
                    if(flag){
                        node.attr({ opacity : 0 }).show().animate({ opacity : 1 }, duration);
                    }
                    else{
                        node.animate({ opacity : 0 }, duration, function () { this.hide() });
                    }
                }
            });
        }
        else{
            this.svgNodes.forEach(function(node){
                if(node.data("name")===name){
                    if(flag){node.show();}
                    else{node.hide();}
                }
            });
        }
    },
getParameterSettings: function()
    {
        return [];
    },
addPort: function(port, locator)
    {
        this._super(port, locator);
        return port;
    },
getPersistentAttributes: function()
    {
        var memento = this._super();

        // add all decorations to the memento
        //
        memento.labels = [];
        this.children.each(function(i,e){
            var labelJSON = e.figure.getPersistentAttributes();
            labelJSON.locator=e.locator.NAME;
            memento.labels.push(labelJSON);
        });

        return memento;
    },
setPersistentAttributes: function(memento)
    {
        this._super(memento);

        // remove all decorations created in the constructor of this element
        //
        this.resetChildren();

        // and add all children of the JSON document.
        //
        $.each(memento.labels, $.proxy(function(i,json){
            // create the figure stored in the JSON
            var figure =  eval("new "+json.type+"()");

            // apply all attributes
            figure.attr(json);

            // instantiate the locator
            var locator =  eval("new "+json.locator+"()");

            // add the new figure as child to this figure
            this.add(figure, locator);
        },this));
    },
symbolPicture: "data:image/png;base64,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",
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "x": 647,
    "y": 76,
    "width": 610,
    "height": 330,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "wasTranslatedToPythonCode": false
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_WhileLayer",
    "ports": [],
    "bgColor": "#F0F0F0",
    "color": "#333333",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "5b1d7c2e-6a41-4f0e-9c3a-2e8f1a7d9b40",
        "x": 270.986328125,
        "y": -26,
        "width": 58.689453125,
        "height": 21,
        "alpha": 1,
        "angle": 0,
        "userData": {},
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "none",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "WhileLoop",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#080808",
        "fontFamily": null,
        "locator": "draw2d.layout.locator.TopLocator"
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2",
        "x": -15,
        "y": 203.39108910891088,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "executionOrder": -1
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "errorDatatype",
              "value": 0,
              "status": 0,
              "executionOrder": -1
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "errorDatatype",
              "value": 0,
              "status": 0,
              "executionOrder": -1
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#636363",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.LeftRelPortLocator",
        "locatorX": 15,
        "locatorY": 61.633663366336634
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "40df04f5-c487-e0ab-b31e-785c7468aa30",
        "x": -15,
        "y": 98.49999999999999,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "executionOrder": -1
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "zmq::socket_t*",
              "value": 0,
              "status": 0,
              "executionOrder": -1
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "zmq::socket_t*",
              "value": 0,
              "status": 0,
              "executionOrder": -1
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#636363",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.LeftRelPortLocator",
        "locatorX": 15,
        "locatorY": 29.848484848484848
      }
    ]
  },
  {
    "type": "GraphLang.ZeroMQ.sendString",
    "id": "190d85a3-c3ca-7125-9c4c-b822a0b888ca",
    "x": 1027,
    "y": 246,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ZeroMQ_sendString",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "0c5d3238-7f39-9626-1f98-729cd7ac52fd",
    "x": 797,
    "y": 276,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "string",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "Hello from GraphLang",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "e4cb7445-067c-ac09-a188-ac79ff88775b",
    "x": 897,
    "y": 241,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "string",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "text",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.ZeroMQ.sendString",
    "id": "3acc549c-0db6-8cb8-c9c7-fe5d90513b3e",
    "x": 1027,
    "y": 106,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ZeroMQ_sendString",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "59d60e4c-31af-a215-5136-d08b39968984",
    "x": 897,
    "y": 91,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "string",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "random",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwRaspiZero.String.to_string",
    "id": "0cd5bb44-458e-e0da-1e7f-1d520384a51a",
    "x": 897,
    "y": 126,
    "width": 88,
    "height": 24.873195781284153,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwRaspiZero_String_to_string",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Double.Random",
    "id": "94eac07c-c6cb-4149-c18e-7f79a90b34c2",
    "x": 767,
    "y": 106,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Double_Random",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "ee4a6132-17d5-8185-100b-d0b696752241",
    "x": 707,
    "y": 156,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "double",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "100",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "4c94e35d-4479-8a64-efd1-1eacf589ae1a",
    "x": 707,
    "y": 116,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "double",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "0",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "3fda1024-1bd8-57f1-3cf8-9ea32a221a48",
    "x": 856,
    "y": 363,
    "width": 32.5615234375,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "bool",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "#009900",
    "color": "#009900",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "false",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwRaspiZero.Time.waitUntilNextMs",
    "id": "8abc3c12-4066-5177-97e5-7f7c90feb9e1",
    "x": 1147,
    "y": 266,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwRaspiZero_Time_waitUntilNextMs",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "9d81ac06-c8c7-ff8b-ba9d-08c50b5a9a31",
    "x": 1147,
    "y": 226,
    "width": 49.369140625,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1000000",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.ZeroMQ.Context",
    "id": "7b0e9167-958c-f4ed-4ce6-e3ef79d5bb44",
    "x": 236,
    "y": 148,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ZeroMQ_Context",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "e893d7e6-65be-1b3f-e95e-bffb7e0bdc0c",
    "x": 209,
    "y": 137,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.ZeroMQ.bind",
    "id": "76ec041c-04ab-d752-d3cc-65d372e1f1bc",
    "x": 434,
    "y": 322,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ZeroMQ_bind",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "167059a8-2f73-1b3f-67a7-684135398aca",
    "x": 243,
    "y": 325,
    "width": 97.60546875,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "string",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "tcp://*:5556",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.ZeroMQ.Socket",
    "id": "c257bc92-49dd-097b-5db1-323e2dac4e48",
    "x": 421,
    "y": 151,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ZeroMQ_Socket",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2",
    "x": -15,
    "y": 203.39108910891088,
    "width": 30,
    "height": 15,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "errorDatatype",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_InputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "errorDatatype",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_OutputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 3,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      }
    ],
    "bgColor": "#636363",
    "color": "#000000",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "40df04f5-c487-e0ab-b31e-785c7468aa30",
    "x": -15,
    "y": 98.49999999999999,
    "width": 30,
    "height": 15,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "zmq::socket_t*",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_InputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "zmq::socket_t*",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_OutputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 3,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      }
    ],
    "bgColor": "#636363",
    "color": "#000000",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2",
    "x": -15,
    "y": 203.39108910891088,
    "width": 30,
    "height": 15,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "errorDatatype",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_InputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "errorDatatype",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_OutputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 3,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      }
    ],
    "bgColor": "#636363",
    "color": "#000000",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "40df04f5-c487-e0ab-b31e-785c7468aa30",
    "x": -15,
    "y": 98.49999999999999,
    "width": 30,
    "height": 15,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "zmq::socket_t*",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_InputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "zmq::socket_t*",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_OutputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 3,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      }
    ],
    "bgColor": "#636363",
    "color": "#000000",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2",
    "x": -15,
    "y": 203.39108910891088,
    "width": 30,
    "height": 15,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "errorDatatype",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_InputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "errorDatatype",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_OutputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 3,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      }
    ],
    "bgColor": "#636363",
    "color": "#000000",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "40df04f5-c487-e0ab-b31e-785c7468aa30",
    "x": -15,
    "y": 98.49999999999999,
    "width": 30,
    "height": 15,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "zmq::socket_t*",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_InputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "zmq::socket_t*",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_OutputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 3,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      }
    ],
    "bgColor": "#636363",
    "color": "#000000",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2",
    "x": -15,
    "y": 203.39108910891088,
    "width": 30,
    "height": 15,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "errorDatatype",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_InputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "errorDatatype",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_OutputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 3,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      }
    ],
    "bgColor": "#636363",
    "color": "#000000",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "40df04f5-c487-e0ab-b31e-785c7468aa30",
    "x": -15,
    "y": 98.49999999999999,
    "width": 30,
    "height": 15,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "zmq::socket_t*",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_InputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "zmq::socket_t*",
          "value": 0,
          "status": 0,
          "executionOrder": -1
        },
        "cssClass": "draw2d_OutputPort",
        "bgColor": "#4F6870",
        "color": "#1B1B1B",
        "stroke": 3,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      }
    ],
    "bgColor": "#636363",
    "color": "#000000",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "HoverConnection",
    "id": "0123e53d-5484-32d6-d448-5591d048eccd",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#009900",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 894.50751953125,
        "y": 375
      },
      {
        "x": 1241,
        "y": 375
      },
      {
        "x": 1241,
        "y": 373
      },
      {
        "x": 1250.9,
        "y": 373
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3fda1024-1bd8-57f1-3cf8-9ea32a221a48",
      "port": "out1"
    },
    "target": {
      "node": "89ac5494-e389-7572-917c-cb0b86e60a4b",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8ba94d76-2f41-dc88-9e8c-ab44ab0d1b96",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 521,
        "y": 170.9999998
      },
      {
        "x": 540,
        "y": 171
      },
      {
        "x": 540,
        "y": 315
      },
      {
        "x": 424,
        "y": 315
      },
      {
        "x": 424,
        "y": 341.9999998
      },
      {
        "x": 434,
        "y": 341.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c257bc92-49dd-097b-5db1-323e2dac4e48",
      "port": "socket_ref_out"
    },
    "target": {
      "node": "76ec041c-04ab-d752-d3cc-65d372e1f1bc",
      "port": "socket_ref_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "600db151-3006-67e6-583e-1d119ae2c6ef",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "40df04f5-c487-e0ab-b31e-785c7468aa30",
      "targetPortName": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 521,
        "y": 170.9999998
      },
      {
        "x": 540,
        "y": 171
      },
      {
        "x": 540,
        "y": 182
      },
      {
        "x": 632,
        "y": 182
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c257bc92-49dd-097b-5db1-323e2dac4e48",
      "port": "socket_ref_out"
    },
    "target": {
      "node": "89ac5494-e389-7572-917c-cb0b86e60a4b",
      "port": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "41c0831f-456a-c00e-489e-87ca74744655",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 336,
        "y": 191.9999998
      },
      {
        "x": 411,
        "y": 192
      },
      {
        "x": 411,
        "y": 194.9999998
      },
      {
        "x": 421,
        "y": 194.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7b0e9167-958c-f4ed-4ce6-e3ef79d5bb44",
      "port": "error_out"
    },
    "target": {
      "node": "c257bc92-49dd-097b-5db1-323e2dac4e48",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2f2af3ed-1c89-802b-b5d9-b409c9b223b6",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "dasharray": "-",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 336,
        "y": 167.9999998
      },
      {
        "x": 411,
        "y": 168
      },
      {
        "x": 411,
        "y": 170.9999998
      },
      {
        "x": 421,
        "y": 170.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7b0e9167-958c-f4ed-4ce6-e3ef79d5bb44",
      "port": "context_ref"
    },
    "target": {
      "node": "c257bc92-49dd-097b-5db1-323e2dac4e48",
      "port": "context_ref_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "30a963fd-7fad-2701-89d7-4416a186f9f2",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 521,
        "y": 194.9999998
      },
      {
        "x": 531,
        "y": 194.9999998
      },
      {
        "x": 531,
        "y": 300
      },
      {
        "x": 414,
        "y": 300
      },
      {
        "x": 414,
        "y": 366
      },
      {
        "x": 434,
        "y": 365.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c257bc92-49dd-097b-5db1-323e2dac4e48",
      "port": "error_out"
    },
    "target": {
      "node": "76ec041c-04ab-d752-d3cc-65d372e1f1bc",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "18b48498-a2b6-e568-87fb-cce40899d360",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "dasharray": "-",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 226.521875,
        "y": 149
      },
      {
        "x": 231.2609375,
        "y": 149
      },
      {
        "x": 231.2609375,
        "y": 167.9999998
      },
      {
        "x": 236,
        "y": 167.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e893d7e6-65be-1b3f-e95e-bffb7e0bdc0c",
      "port": "out1"
    },
    "target": {
      "node": "7b0e9167-958c-f4ed-4ce6-e3ef79d5bb44",
      "port": "context_number"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f5abd992-8c5e-cd02-f53a-62090488ccde",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "f44d547e-4a2d-1b91-1219-5080353cd3f2",
      "targetPortName": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 534,
        "y": 365.9999998
      },
      {
        "x": 622,
        "y": 366
      },
      {
        "x": 622,
        "y": 286.8910891089109
      },
      {
        "x": 632,
        "y": 286.8910891089109
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "76ec041c-04ab-d752-d3cc-65d372e1f1bc",
      "port": "error_out"
    },
    "target": {
      "node": "89ac5494-e389-7572-917c-cb0b86e60a4b",
      "port": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "357222c1-a742-2923-01bc-6a57dcd06412",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 318.6369140625,
        "y": 337
      },
      {
        "x": 400,
        "y": 337
      },
      {
        "x": 400,
        "y": 354
      },
      {
        "x": 434,
        "y": 353.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "167059a8-2f73-1b3f-67a7-684135398aca",
      "port": "out1"
    },
    "target": {
      "node": "76ec041c-04ab-d752-d3cc-65d372e1f1bc",
      "port": "bind_str_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8534beae-09c3-54bd-dadc-7f773960d611",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#AA2200",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 865,
        "y": 136
      },
      {
        "x": 889.5,
        "y": 136
      },
      {
        "x": 889.5,
        "y": 143
      },
      {
        "x": 899.3829101568001,
        "y": 143
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "94eac07c-c6cb-4149-c18e-7f79a90b34c2",
      "port": "out1"
    },
    "target": {
      "node": "0cd5bb44-458e-e0da-1e7f-1d520384a51a",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3bb5a509-06e1-d629-007a-0b49ace96e92",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 1206.8951171875,
        "y": 238
      },
      {
        "x": 1217,
        "y": 238
      },
      {
        "x": 1217,
        "y": 259
      },
      {
        "x": 1137,
        "y": 259
      },
      {
        "x": 1137,
        "y": 285.9999998
      },
      {
        "x": 1147,
        "y": 285.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "9d81ac06-c8c7-ff8b-ba9d-08c50b5a9a31",
      "port": "out1"
    },
    "target": {
      "node": "8abc3c12-4066-5177-97e5-7f7c90feb9e1",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f40c0037-b031-f189-0006-2fbf3264ffae",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 662,
        "y": 286.8910891089109
      },
      {
        "x": 790,
        "y": 287
      },
      {
        "x": 790,
        "y": 195
      },
      {
        "x": 1010,
        "y": 195
      },
      {
        "x": 1010,
        "y": 154
      },
      {
        "x": 1027,
        "y": 154
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "89ac5494-e389-7572-917c-cb0b86e60a4b",
      "port": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0"
    },
    "target": {
      "node": "3acc549c-0db6-8cb8-c9c7-fe5d90513b3e",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "279b8dea-a458-1690-87be-b77ba3fb862b",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 950.2259765625,
        "y": 103
      },
      {
        "x": 1010,
        "y": 103
      },
      {
        "x": 1010,
        "y": 130
      },
      {
        "x": 1027,
        "y": 130
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "59d60e4c-31af-a215-5136-d08b39968984",
      "port": "out1"
    },
    "target": {
      "node": "3acc549c-0db6-8cb8-c9c7-fe5d90513b3e",
      "port": "topic_str_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8546bba4-ee1b-fa28-19fb-c5149919e0af",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 929.558203125,
        "y": 253
      },
      {
        "x": 992,
        "y": 253
      },
      {
        "x": 992,
        "y": 270
      },
      {
        "x": 1027,
        "y": 270
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e4cb7445-067c-ac09-a188-ac79ff88775b",
      "port": "out1"
    },
    "target": {
      "node": "190d85a3-c3ca-7125-9c4c-b822a0b888ca",
      "port": "topic_str_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f8d01105-e206-5e08-81de-43849b03f66e",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 931.8060546875,
        "y": 288
      },
      {
        "x": 1010,
        "y": 288
      },
      {
        "x": 1010,
        "y": 282
      },
      {
        "x": 1027,
        "y": 282
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "0c5d3238-7f39-9626-1f98-729cd7ac52fd",
      "port": "out1"
    },
    "target": {
      "node": "190d85a3-c3ca-7125-9c4c-b822a0b888ca",
      "port": "data_str_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "35ae3869-984e-e643-a26d-c85186ecfe20",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 662,
        "y": 182
      },
      {
        "x": 700,
        "y": 182
      },
      {
        "x": 700,
        "y": 187
      },
      {
        "x": 1000,
        "y": 187
      },
      {
        "x": 1000,
        "y": 118
      },
      {
        "x": 1027,
        "y": 118
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "89ac5494-e389-7572-917c-cb0b86e60a4b",
      "port": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0"
    },
    "target": {
      "node": "3acc549c-0db6-8cb8-c9c7-fe5d90513b3e",
      "port": "socket_ref_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7298d0ec-2f57-51ed-acad-0faee1f70549",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 1127,
        "y": 154
      },
      {
        "x": 1137,
        "y": 154
      },
      {
        "x": 1137,
        "y": 239
      },
      {
        "x": 1017,
        "y": 239
      },
      {
        "x": 1017,
        "y": 294
      },
      {
        "x": 1027,
        "y": 294
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3acc549c-0db6-8cb8-c9c7-fe5d90513b3e",
      "port": "error_out"
    },
    "target": {
      "node": "190d85a3-c3ca-7125-9c4c-b822a0b888ca",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "666b58d3-22b2-c67a-3ef8-3f972560a785",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 1127,
        "y": 118
      },
      {
        "x": 1147,
        "y": 118
      },
      {
        "x": 1147,
        "y": 219
      },
      {
        "x": 1010,
        "y": 219
      },
      {
        "x": 1010,
        "y": 258
      },
      {
        "x": 1027,
        "y": 258
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3acc549c-0db6-8cb8-c9c7-fe5d90513b3e",
      "port": "socket_ref_out"
    },
    "target": {
      "node": "190d85a3-c3ca-7125-9c4c-b822a0b888ca",
      "port": "socket_ref_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "169e5461-15ba-8cb5-6ca2-9645e4e9cd55",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#AA2200",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 724.85,
        "y": 128
      },
      {
        "x": 750,
        "y": 128
      },
      {
        "x": 750,
        "y": 121
      },
      {
        "x": 769,
        "y": 121
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "4c94e35d-4479-8a64-efd1-1eacf589ae1a",
      "port": "out1"
    },
    "target": {
      "node": "94eac07c-c6cb-4149-c18e-7f79a90b34c2",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "71465311-9e66-afc0-44d9-26391664c34c",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 988.5169033216001,
        "y": 144.8790481919999
      },
      {
        "x": 1010,
        "y": 145
      },
      {
        "x": 1010,
        "y": 142
      },
      {
        "x": 1027,
        "y": 142
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "0cd5bb44-458e-e0da-1e7f-1d520384a51a",
      "port": "out1"
    },
    "target": {
      "node": "3acc549c-0db6-8cb8-c9c7-fe5d90513b3e",
      "port": "data_str_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5d5ee6cb-bc92-990f-fb3e-9ccfb0970212",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#AA2200",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 738.8650390625,
        "y": 168
      },
      {
        "x": 750,
        "y": 167.5
      },
      {
        "x": 750,
        "y": 151
      },
      {
        "x": 769,
        "y": 151
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "ee4a6132-17d5-8185-100b-d0b696752241",
      "port": "out1"
    },
    "target": {
      "node": "94eac07c-c6cb-4149-c18e-7f79a90b34c2",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "63311e4f-72c3-d761-7aac-32489d0cbe8d",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 1127,
        "y": 294
      },
      {
        "x": 1137,
        "y": 294
      },
      {
        "x": 1137,
        "y": 309.9999998
      },
      {
        "x": 1147,
        "y": 309.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "190d85a3-c3ca-7125-9c4c-b822a0b888ca",
      "port": "error_out"
    },
    "target": {
      "node": "8abc3c12-4066-5177-97e5-7f7c90feb9e1",
      "port": "in2"
    }
  }
],
});
