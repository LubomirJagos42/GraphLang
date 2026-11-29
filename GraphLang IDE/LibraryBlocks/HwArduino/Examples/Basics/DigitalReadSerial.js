/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Basics.DigitalReadSerial - same program as official Arduino example 01.Basics/DigitalReadSerial.
 *  Reads digital input on pin 2 and prints state to Serial Monitor.
 *  Wiring: Push button between pin 2 and 5V, 10k pull-down resistor between pin 2 and GND.
 *  Expected: Serial Monitor 9600 baud prints 1 when button is pressed, 0 otherwise.
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Basics.DigitalReadSerial = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Basics.DigitalReadSerial",

    docString: "<b>DigitalReadSerial</b> - Arduino example (01.Basics/DigitalReadSerial)<br/>Reads digital input on pin 2 and prints state to Serial Monitor.<ul><li><i>Wiring:</i> Push button between pin 2 and 5V, 10k pull-down resistor between pin 2 and GND.</li><li><i>Expected:</i> Serial Monitor 9600 baud prints 1 when button is pressed, 0 otherwise.</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

    init: function(attr, setter, getter)
    {
        this._super($.extend({stroke:0, bgColor:null, width:60, height:60, flagAutoCreatePorts: false}, attr), setter, getter);
        var port;
        this.persistPorts=false;
    },

    createShapeElement: function()
    {
        var shape = this._super();
        this.originalWidth = 60;
        this.originalHeight = 60;
        return shape;
    },

    createSet: function(){
        this.canvas.paper.setStart();
        // BoundingBox
        shape = this.canvas.paper.path("M0,0 L60,0 L60,60 L0,60");
        shape.attr({"stroke":"none","stroke-width":0,"fill":"none"});
        shape.data("name","BoundingBox");

        // Rectangle
        shape = this.canvas.paper.path('M0,0L60,0L60,60L0,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Line
        shape = this.canvas.paper.path('M7,38L13,38L13,20L25,20L25,38L32,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M36,29L52,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M48,25L52,29L48,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'DigitalRd');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"DigitalRd","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "99ba6a81-dcc3-d7c9-a7ba-79dbe259ee3a",
    "x": 480.361328125,
    "y": 10,
    "width": 571.6875,
    "height": 305,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isLoop": true
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_WhileLayer",
    "bgColor": "#F0F0F0",
    "color": "#333333",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "40f2e063-0df9-0913-81f6-8e7d771be242",
        "x": 251.830078125,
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
        "id": "748ef086-ba36-3844-4e07-bd88b8fe4b8f",
        "x": -15,
        "y": 225.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true,
          "executionOrder": -1
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "748ef086-ba36-3844-4e07-bd88b8fe4b8f-in0",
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
            "name": "748ef086-ba36-3844-4e07-bd88b8fe4b8f-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "748ef086-ba36-3844-4e07-bd88b8fe4b8f-out0",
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
            "name": "748ef086-ba36-3844-4e07-bd88b8fe4b8f-out0",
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
        "locatorY": 73.9344262295082
      }
    ],
    "ports": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "0cdee0a1-8211-8ef9-0aab-85d07d4f3342",
    "x": 977.048828125,
    "y": 280,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "bool",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "99ba6a81-dcc3-d7c9-a7ba-79dbe259ee3a",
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
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "5a19a255-2c02-e342-f2e7-a01095273a04",
    "x": 811.361328125,
    "y": 207.9999998,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "uint",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "99ba6a81-dcc3-d7c9-a7ba-79dbe259ee3a",
    "bgColor": "#FFFFFF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "db0b5b30-8058-b799-2739-e175300e405d",
    "x": 842.048828125,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "99ba6a81-dcc3-d7c9-a7ba-79dbe259ee3a",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "67dc7c34-1bdb-5246-0af1-c539ff2f2d5e",
    "x": 693.361328125,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "99ba6a81-dcc3-d7c9-a7ba-79dbe259ee3a",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "7790052f-dca2-881e-323c-e737aa063242",
    "x": 518.361328125,
    "y": 207.9999998,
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
    "composite": "99ba6a81-dcc3-d7c9-a7ba-79dbe259ee3a",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "2",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.digitalRead",
    "id": "f1ba2395-f991-1610-f843-8d8ddf24dd71",
    "x": 549.361328125,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_digitalRead",
    "composite": "99ba6a81-dcc3-d7c9-a7ba-79dbe259ee3a",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.begin",
    "id": "19b3f4a4-4738-83a4-dd04-65d1b7f6952d",
    "x": 89.021484375,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_begin",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "3391aa1f-efc2-2812-8a9c-304bca6d4c99",
    "x": 38,
    "y": 207.9999998,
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
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "9600",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.pinMode",
    "id": "cb85d876-2965-52cc-7288-6b351c87fafc",
    "x": 340.361328125,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_pinMode",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "d4b4f56a-9fed-c2a8-d867-2b690e8f1e47",
    "x": 309.361328125,
    "y": 207.9999998,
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
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "2",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Constants.PinMode",
    "id": "90433e29-c2d0-47cf-a028-8e1ce48e74dd",
    "x": 213.021484375,
    "y": 219.9999998,
    "width": 52,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "nodeLabel": "externDefinedValue",
      "sourceFigureId": null,
      "optionEditorValues": [
        {
          "value": "OUTPUT",
          "name": ""
        },
        {
          "value": "INPUT",
          "name": ""
        },
        {
          "value": "INPUT_PULLUP",
          "name": ""
        },
        {
          "value": "INPUT_PULLDOWN",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Constants_PinMode",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "INPUT",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "748ef086-ba36-3844-4e07-bd88b8fe4b8f",
    "x": -15,
    "y": 225.5,
    "width": 30,
    "height": 15,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "isTunnel": true,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "748ef086-ba36-3844-4e07-bd88b8fe4b8f-in0",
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
        "name": "748ef086-ba36-3844-4e07-bd88b8fe4b8f-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "748ef086-ba36-3844-4e07-bd88b8fe4b8f-out0",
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
        "name": "748ef086-ba36-3844-4e07-bd88b8fe4b8f-out0",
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
    "id": "657917c3-4b8f-57f5-897c-72ee0577dde2",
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
        "x": 649.361328125,
        "y": 243.9999998
      },
      {
        "x": 693.361328125,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f1ba2395-f991-1610-f843-8d8ddf24dd71",
      "port": "errorOut"
    },
    "target": {
      "node": "67dc7c34-1bdb-5246-0af1-c539ff2f2d5e",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ff1f874b-8295-ab31-f0da-94c70c4479b0",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#009900",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 1015.55634765625,
        "y": 292
      },
      {
        "x": 1030.944150390625,
        "y": 292
      },
      {
        "x": 1030.944150390625,
        "y": 284.5
      },
      {
        "x": 1046.331953125,
        "y": 284.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "0cdee0a1-8211-8ef9-0aab-85d07d4f3342",
      "port": "out1"
    },
    "target": {
      "node": "99ba6a81-dcc3-d7c9-a7ba-79dbe259ee3a",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d71c6563-8d23-b332-e856-acdad049d0fb",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 649.361328125,
        "y": 219.9999998
      },
      {
        "x": 693.361328125,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f1ba2395-f991-1610-f843-8d8ddf24dd71",
      "port": "value"
    },
    "target": {
      "node": "67dc7c34-1bdb-5246-0af1-c539ff2f2d5e",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e0dc1a60-a800-87c8-db87-5110516c062e",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 259.8613571546742,
        "y": 230.6004333695055
      },
      {
        "x": 300.11134263983706,
        "y": 230.6004333695055
      },
      {
        "x": 300.11134263983706,
        "y": 231.9999998
      },
      {
        "x": 340.361328125,
        "y": 231.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "90433e29-c2d0-47cf-a028-8e1ce48e74dd",
      "port": "out1"
    },
    "target": {
      "node": "cb85d876-2965-52cc-7288-6b351c87fafc",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7e490507-8238-463e-b1ab-fbb38355c9d9",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 76.87255859375,
        "y": 219.9999998
      },
      {
        "x": 89.021484375,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3391aa1f-efc2-2812-8a9c-304bca6d4c99",
      "port": "out1"
    },
    "target": {
      "node": "19b3f4a4-4738-83a4-dd04-65d1b7f6952d",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "217bfcdd-fe5f-9cd1-ca52-a2ac2ae4e9f6",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 327.211328125,
        "y": 219.9999998
      },
      {
        "x": 340.361328125,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d4b4f56a-9fed-c2a8-d867-2b690e8f1e47",
      "port": "out1"
    },
    "target": {
      "node": "cb85d876-2965-52cc-7288-6b351c87fafc",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "63ffc782-64d3-b38d-179b-a0de5db108d4",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 536.211328125,
        "y": 219.9999998
      },
      {
        "x": 549.361328125,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7790052f-dca2-881e-323c-e737aa063242",
      "port": "out1"
    },
    "target": {
      "node": "f1ba2395-f991-1610-f843-8d8ddf24dd71",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0a41003e-8627-8094-ec4a-e5d1e25b2c1e",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 828.883203125,
        "y": 219.9999998
      },
      {
        "x": 842.048828125,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5a19a255-2c02-e342-f2e7-a01095273a04",
      "port": "out1"
    },
    "target": {
      "node": "db0b5b30-8058-b799-2739-e175300e405d",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7d869110-73fa-68da-f6e3-fb18740b068f",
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
        "x": 189.021484375,
        "y": 243.9999998
      },
      {
        "x": 340.361328125,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "19b3f4a4-4738-83a4-dd04-65d1b7f6952d",
      "port": "errorOut"
    },
    "target": {
      "node": "cb85d876-2965-52cc-7288-6b351c87fafc",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "46fa6aa4-2ff9-5914-5466-1bb10dc77dfc",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "748ef086-ba36-3844-4e07-bd88b8fe4b8f",
      "targetPortName": "748ef086-ba36-3844-4e07-bd88b8fe4b8f-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 440.361328125,
        "y": 243.9999998
      },
      {
        "x": 452.861328125,
        "y": 243.9999998
      },
      {
        "x": 452.861328125,
        "y": 243
      },
      {
        "x": 465.361328125,
        "y": 243
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "cb85d876-2965-52cc-7288-6b351c87fafc",
      "port": "errorOut"
    },
    "target": {
      "node": "99ba6a81-dcc3-d7c9-a7ba-79dbe259ee3a",
      "port": "748ef086-ba36-3844-4e07-bd88b8fe4b8f-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6aed39e3-86ea-a690-a925-87a6c9376ce9",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "748ef086-ba36-3844-4e07-bd88b8fe4b8f",
      "sourcePortName": "748ef086-ba36-3844-4e07-bd88b8fe4b8f-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 495.361328125,
        "y": 243
      },
      {
        "x": 522.361328125,
        "y": 243
      },
      {
        "x": 522.361328125,
        "y": 243.9999998
      },
      {
        "x": 549.361328125,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "99ba6a81-dcc3-d7c9-a7ba-79dbe259ee3a",
      "port": "748ef086-ba36-3844-4e07-bd88b8fe4b8f-out0"
    },
    "target": {
      "node": "f1ba2395-f991-1610-f843-8d8ddf24dd71",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1335fd64-43f8-1c5b-bbe4-b8b96cff5df6",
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
        "x": 793.361328125,
        "y": 243.9999998
      },
      {
        "x": 842.048828125,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "67dc7c34-1bdb-5246-0af1-c539ff2f2d5e",
      "port": "errorOut"
    },
    "target": {
      "node": "db0b5b30-8058-b799-2739-e175300e405d",
      "port": "error_in"
    }
  }
],

    setPersistentAttributes: function(memento){
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);
    },

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAQAElEQVR4Aeyde/BVUxTH181jKo1XoqhUyGsGFZoaNYOUkfcjj4gIk8yIGM/xB2HyGL8QY4SEISKMV3mM9IdnhZloyqOUZNJ4peipz567j3PP775+95xzzz7nrt/81t17r7332muv/T1rP+6557Taon9qgRgt0Er0Ty0QowUUYDEaV0WLKMAUBbFaQAEWq3lVuAJMMRCrBRRgsZo3RuEpER0KYL169RKl7NsgDJZDASxMw1q3MSwQCcDmz58vStmzQRSXQCQAi0IRlZFNCyjAsjmuzvRKAebMUGRTEQVYs3FVRpQWUIBFaU2V1cwCCrBmJlFGlBZQgEVpTZXVzAIKsGYmUUaUFnAWYPfdd5+0adOmIvXs2VNWrlwZpU0SlfXGG2+YPhMmqkhEjTsLMNs/vuu8+OKLpRQNGzZMWrdubYtr6JgF6gmwmrp+xhlnyKRJk0rS+PHjZeedd65JtlaK3wLOAyx+E2gLcVogMwDbsGGDDB8+3KxfHnvssQKbvfLKK7LDDjuYfMqR+eeff8rNN98sPXr0MHVY7+22225yxRVXyC+//EIRQ3yJ3759e0HGI4884pXv1KmTTJw4Uf7991+ZOXOmHHrooUbOrrvuKnfeeafYdhDCegr5L7zwglx33XWy4447mrLUQe6WLVsoVpZ++ukno5utS/u33HKL/P3332XrJZ2ZGYBtt912ctttt0nHjh3NAH/33XfGtkuXLpWbbrpJ9t57b8On3KpVq2Tw4MHS1NQkxx9/vEydOlUAT58+feTJJ580A7lu3TpT337cfffdRv5ll10mDz30kACkG264QS644AIZOXKknH322UZG9+7d5fbbb5cpU6bYql44duxY0xb6IGPjxo1y7rnnygMPPOCVKRaZN2+e9O3bV5555hm59NJLjYwTTjhB2AidddZZ8scffxSr5gTPeYBxlXL1lyK8g7XkPvvsY0DErvLee++VtWvXyh133CGADK8CyCj7ySefyLfffiuUefjhh4VBuuiii+T111+Xk046SebMmSOLFy+mqEc//vij8VSA6pJLLhG85Lbbbmt4L774ogExMqZPny577LGHvPnmm/LPP/949YngqdDXyqAdQA3AlixZQpFmBNDpA+F7773ngerxxx+Xp59+Wj744AN58MEHm9VzheE8wCrtIrt06VJgyzPPPFNOP/10c5Vfc8015qpn4IcOHeqVO/HEE+XXX3+V0aNHezwieDc8xaZNmwSCZ2nAgAFy0EEH2aSZKpmmDj/8cDnkkEM8PtMsQGfqwkN5GVsjeD/Kb42af7zglVdeKStWrJB3333X8IIfCxcuNCBis+OvS7lBgwaZO4rfeust+f3332E5R84DDMOW20X6BxfrAhKmyt13312eeuop4ZyMKQk++X7CwyxYsECsBwJEt956q7+IF2cNh8fyGPkIAG/Xrl0+JZLL5WSbbbaRYn9HHnlkM/b+++8vbdu2lblz5zbLgwH48MTr168X1mszZswQS++88465EFif/fbbbxSPh0JIdR5gtfSta9eucvTRR5uqBx98sAA2k8h/sAC///77DR+vMGLECLOu2mWXXeS4447LlyoMDjzwwEJGPgXocrlcPlU6YIpnfViqBDoVy8ODwZ82bZqcd955BYTeX375pfz111/qwTBSvejVV1+V559/Xhh8rnbS/ranTJli1ky9e/cW1mNc/ewqX3vtNbMb9JeNKs4airVhUN7mzZuFtdlOO+0UzDLpfffd14Sss5BRjFavXm2mSlPQsY/MeTAW9ExzTI2sawhJw8f2TIsswPEo7MKYYlvnvwlgzbRo0SKKxULWG/mFs5kANEcccYSf7cU7dOhgLpRPP/3UANHL2Bph3TVw4EA59thjBZBtZTn3nymAMc2w42JHxu6TBTshafjk49UAFPE1a9YUDAhrGsDHeodBL8iMIIHnZDdqRbHRwDOxKTjqqKMsuyDkAujXr5+89NJL8vHHH3t5eL3nnntOPvvsM7PJYMPgZToUcR5gGHbMmDFSjr766itjUqZCzopOO+00OeWUUwyPkDR88gHYOeecYxbHF154ofkKiumU9Q07UAYUT8a0aQRE+MHZHDs/u2np37+/fPHFF8LXXZ07dy7aEhsIjli23357GTJkiIwbN85sSkaNGiXskplCr776arO5KCogYabzAOMk/YknnpBytGzZMnPWxVTIlcwJvd01EpKGTz5T5cknn2yOMVq1aiXXXnutcK6Fx/r8889lwoQJZkqi3ajHBg8G4G+88UbTLsccTOOnnnpq2abYiKDb+eefb87fWNyz8x05cqQ53mBTU1ZAgpnOAowrlUGvhjjj4hD166+/luXLlxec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",

});
