/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Digital.Button - same program as official Arduino example 02.Digital/Button.
 *  Turns on LED when button on pin 2 is pressed (if/else of original is replaced by writing read state directly to LED).
 *  Wiring: Push button between pin 2 and 5V, 10k resistor between pin 2 and GND, LED_BUILTIN as output.
 *  Expected: On board LED lights while button is pressed.
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Digital.Button = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Digital.Button",

    docString: "<b>Button</b> - Arduino example (02.Digital/Button)<br/>Turns on LED when button on pin 2 is pressed (if/else of original is replaced by writing read state directly to LED).<ul><li><i>Wiring:</i> Push button between pin 2 and 5V, 10k resistor between pin 2 and GND, LED_BUILTIN as output.</li><li><i>Expected:</i> On board LED lights while button is pressed.</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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
        shape = this.canvas.paper.path('M7,29L21,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M17,25L21,29L17,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M25,38L31,38L31,20L43,20L43,38L52,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Button');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Button","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "26f29c63-3f0d-c3ff-0c77-ccee847104ed",
    "x": 639.62109375,
    "y": 10,
    "width": 502.140625,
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
        "id": "1817736a-befe-21b3-6ebd-d67f35314cc1",
        "x": 217.056640625,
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
        "id": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a",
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
            "id": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a-in0",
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
            "name": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a-out0",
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
            "name": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a-out0",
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
    "id": "fc9199e3-cd32-d875-ec19-0e4815ab8152",
    "x": 1066.76171875,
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
    "composite": "26f29c63-3f0d-c3ff-0c77-ccee847104ed",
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
    "type": "HwArduino.IO.Constants.ArduinoDigitalPin",
    "id": "0de13ba1-152f-6292-9f9f-152a16b539bb",
    "x": 832.62109375,
    "y": 207.9999998,
    "width": 10,
    "height": 10,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "nodeLabel": "externDefinedValue",
      "sourceFigureId": null,
      "optionEditorValues": [
        {
          "value": "LED_BUILTIN",
          "name": ""
        },
        {
          "value": "0",
          "name": ""
        },
        {
          "value": "1",
          "name": ""
        },
        {
          "value": "2",
          "name": ""
        },
        {
          "value": "3",
          "name": ""
        },
        {
          "value": "4",
          "name": ""
        },
        {
          "value": "5",
          "name": ""
        },
        {
          "value": "6",
          "name": ""
        },
        {
          "value": "7",
          "name": ""
        },
        {
          "value": "8",
          "name": ""
        },
        {
          "value": "9",
          "name": ""
        },
        {
          "value": "10",
          "name": ""
        },
        {
          "value": "11",
          "name": ""
        },
        {
          "value": "12",
          "name": ""
        },
        {
          "value": "13",
          "name": ""
        },
        {
          "value": "14",
          "name": ""
        },
        {
          "value": "15",
          "name": ""
        },
        {
          "value": "16",
          "name": ""
        },
        {
          "value": "17",
          "name": ""
        },
        {
          "value": "18",
          "name": ""
        },
        {
          "value": "19",
          "name": ""
        },
        {
          "value": "D0",
          "name": ""
        },
        {
          "value": "D1",
          "name": ""
        },
        {
          "value": "D2",
          "name": ""
        },
        {
          "value": "D3",
          "name": ""
        },
        {
          "value": "D4",
          "name": ""
        },
        {
          "value": "D5",
          "name": ""
        },
        {
          "value": "D6",
          "name": ""
        },
        {
          "value": "D7",
          "name": ""
        },
        {
          "value": "D8",
          "name": ""
        },
        {
          "value": "D9",
          "name": ""
        },
        {
          "value": "D10",
          "name": ""
        },
        {
          "value": "D11",
          "name": ""
        },
        {
          "value": "D12",
          "name": ""
        },
        {
          "value": "D13",
          "name": ""
        },
        {
          "value": "D14",
          "name": ""
        },
        {
          "value": "D15",
          "name": ""
        },
        {
          "value": "D16",
          "name": ""
        },
        {
          "value": "D17",
          "name": ""
        },
        {
          "value": "D18",
          "name": ""
        },
        {
          "value": "D19",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Constants_ArduinoDigitalPin",
    "composite": "26f29c63-3f0d-c3ff-0c77-ccee847104ed",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "LED_BUILTIN",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.digitalWrite",
    "id": "bbdb9d5c-df0e-ee28-f24d-345913884ba9",
    "x": 931.76171875,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_digitalWrite",
    "composite": "26f29c63-3f0d-c3ff-0c77-ccee847104ed",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "5fdf26ef-d9cb-da70-39f5-7ce956158d1d",
    "x": 677.62109375,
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
    "composite": "26f29c63-3f0d-c3ff-0c77-ccee847104ed",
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
    "id": "73fc6100-6dbf-c161-f4d9-7128d5b27b99",
    "x": 708.62109375,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_digitalRead",
    "composite": "26f29c63-3f0d-c3ff-0c77-ccee847104ed",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Digital.pinMode",
    "id": "11c96b68-491e-6a93-32da-11236f2a8e66",
    "x": 248.28125,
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
    "type": "HwArduino.IO.Constants.ArduinoDigitalPin",
    "id": "a248accd-8b94-f7bf-82c7-abe3f5a21dfa",
    "x": 149.140625,
    "y": 207.9999998,
    "width": 10,
    "height": 10,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "nodeLabel": "externDefinedValue",
      "sourceFigureId": null,
      "optionEditorValues": [
        {
          "value": "LED_BUILTIN",
          "name": ""
        },
        {
          "value": "0",
          "name": ""
        },
        {
          "value": "1",
          "name": ""
        },
        {
          "value": "2",
          "name": ""
        },
        {
          "value": "3",
          "name": ""
        },
        {
          "value": "4",
          "name": ""
        },
        {
          "value": "5",
          "name": ""
        },
        {
          "value": "6",
          "name": ""
        },
        {
          "value": "7",
          "name": ""
        },
        {
          "value": "8",
          "name": ""
        },
        {
          "value": "9",
          "name": ""
        },
        {
          "value": "10",
          "name": ""
        },
        {
          "value": "11",
          "name": ""
        },
        {
          "value": "12",
          "name": ""
        },
        {
          "value": "13",
          "name": ""
        },
        {
          "value": "14",
          "name": ""
        },
        {
          "value": "15",
          "name": ""
        },
        {
          "value": "16",
          "name": ""
        },
        {
          "value": "17",
          "name": ""
        },
        {
          "value": "18",
          "name": ""
        },
        {
          "value": "19",
          "name": ""
        },
        {
          "value": "D0",
          "name": ""
        },
        {
          "value": "D1",
          "name": ""
        },
        {
          "value": "D2",
          "name": ""
        },
        {
          "value": "D3",
          "name": ""
        },
        {
          "value": "D4",
          "name": ""
        },
        {
          "value": "D5",
          "name": ""
        },
        {
          "value": "D6",
          "name": ""
        },
        {
          "value": "D7",
          "name": ""
        },
        {
          "value": "D8",
          "name": ""
        },
        {
          "value": "D9",
          "name": ""
        },
        {
          "value": "D10",
          "name": ""
        },
        {
          "value": "D11",
          "name": ""
        },
        {
          "value": "D12",
          "name": ""
        },
        {
          "value": "D13",
          "name": ""
        },
        {
          "value": "D14",
          "name": ""
        },
        {
          "value": "D15",
          "name": ""
        },
        {
          "value": "D16",
          "name": ""
        },
        {
          "value": "D17",
          "name": ""
        },
        {
          "value": "D18",
          "name": ""
        },
        {
          "value": "D19",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Constants_ArduinoDigitalPin",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "LED_BUILTIN",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Constants.PinMode",
    "id": "c6b8885d-d0a8-bd57-cd33-97a3051d1d44",
    "x": 69.140625,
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
    "text": "OUTPUT",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.pinMode",
    "id": "8282d165-d539-9f6d-d75d-b5f04b409abc",
    "x": 499.62109375,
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
    "id": "972d4ebb-bb02-473a-5b81-c2b27de8c04a",
    "x": 468.62109375,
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
    "id": "236d4237-4238-066f-41bd-6c97d280f087",
    "x": 372.28125,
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
    "id": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a",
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
        "id": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a-in0",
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
        "name": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a-out0",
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
        "name": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a-out0",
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
    "id": "cc09076a-03e9-43a4-5928-42fb444f6fbd",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a",
      "sourcePortName": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 654.62109375,
        "y": 243
      },
      {
        "x": 681.62109375,
        "y": 243
      },
      {
        "x": 681.62109375,
        "y": 243.9999998
      },
      {
        "x": 708.62109375,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "26f29c63-3f0d-c3ff-0c77-ccee847104ed",
      "port": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a-out0"
    },
    "target": {
      "node": "73fc6100-6dbf-c161-f4d9-7128d5b27b99",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2a92aca4-015f-77ca-2a05-0d3885c8040b",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a",
      "targetPortName": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 599.62109375,
        "y": 243.9999998
      },
      {
        "x": 612.12109375,
        "y": 243.9999998
      },
      {
        "x": 612.12109375,
        "y": 243
      },
      {
        "x": 624.62109375,
        "y": 243
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8282d165-d539-9f6d-d75d-b5f04b409abc",
      "port": "errorOut"
    },
    "target": {
      "node": "26f29c63-3f0d-c3ff-0c77-ccee847104ed",
      "port": "88b496e4-a8f4-e785-c0e5-8d3b664bbf5a-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c4833a5c-6ced-dc74-f235-11451780435a",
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
        "x": 348.28125,
        "y": 243.9999998
      },
      {
        "x": 499.62109375,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "11c96b68-491e-6a93-32da-11236f2a8e66",
      "port": "errorOut"
    },
    "target": {
      "node": "8282d165-d539-9f6d-d75d-b5f04b409abc",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c7a2422b-8844-5380-57ab-9c4b84d753b4",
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
        "x": 808.62109375,
        "y": 219.9999998
      },
      {
        "x": 870.19140625,
        "y": 219.9999998
      },
      {
        "x": 870.19140625,
        "y": 231.9999998
      },
      {
        "x": 931.76171875,
        "y": 231.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "73fc6100-6dbf-c161-f4d9-7128d5b27b99",
      "port": "value"
    },
    "target": {
      "node": "bbdb9d5c-df0e-ee28-f24d-345913884ba9",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "dc59c7e2-db39-4bbf-bef1-ffb5521d8cb5",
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
        "x": 695.47109375,
        "y": 219.9999998
      },
      {
        "x": 708.62109375,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5fdf26ef-d9cb-da70-39f5-7ce956158d1d",
      "port": "out1"
    },
    "target": {
      "node": "73fc6100-6dbf-c161-f4d9-7128d5b27b99",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "61503b05-7aea-658c-eab6-ca523b4c3c45",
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
        "x": 486.47109375,
        "y": 219.9999998
      },
      {
        "x": 499.62109375,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "972d4ebb-bb02-473a-5b81-c2b27de8c04a",
      "port": "out1"
    },
    "target": {
      "node": "8282d165-d539-9f6d-d75d-b5f04b409abc",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "00ff0507-e747-e47a-6e28-a8cd75c7cc20",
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
        "x": 234.5912939354073,
        "y": 218.6004333695055
      },
      {
        "x": 241.43627196770365,
        "y": 218.6004333695055
      },
      {
        "x": 241.43627196770365,
        "y": 219.9999998
      },
      {
        "x": 248.28125,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "a248accd-8b94-f7bf-82c7-abe3f5a21dfa",
      "port": "out1"
    },
    "target": {
      "node": "11c96b68-491e-6a93-32da-11236f2a8e66",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "75fc0414-4516-8a6d-2bd5-2a5342574bb6",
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
        "x": 129.35911806514298,
        "y": 230.6004333695055
      },
      {
        "x": 188.8201840325715,
        "y": 230.6004333695055
      },
      {
        "x": 188.8201840325715,
        "y": 231.9999998
      },
      {
        "x": 248.28125,
        "y": 231.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c6b8885d-d0a8-bd57-cd33-97a3051d1d44",
      "port": "out1"
    },
    "target": {
      "node": "11c96b68-491e-6a93-32da-11236f2a8e66",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "4c29aa6b-3dd8-f88c-9da1-d752c455d25e",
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
        "x": 419.1211227796742,
        "y": 230.6004333695055
      },
      {
        "x": 459.37110826483706,
        "y": 230.6004333695055
      },
      {
        "x": 459.37110826483706,
        "y": 231.9999998
      },
      {
        "x": 499.62109375,
        "y": 231.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "236d4237-4238-066f-41bd-6c97d280f087",
      "port": "out1"
    },
    "target": {
      "node": "8282d165-d539-9f6d-d75d-b5f04b409abc",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6353078d-c0f6-533b-7f19-7897526501f4",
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
        "x": 918.0717626854073,
        "y": 218.6004333695055
      },
      {
        "x": 924.9167407177036,
        "y": 218.6004333695055
      },
      {
        "x": 924.9167407177036,
        "y": 219.9999998
      },
      {
        "x": 931.76171875,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "0de13ba1-152f-6292-9f9f-152a16b539bb",
      "port": "out1"
    },
    "target": {
      "node": "bbdb9d5c-df0e-ee28-f24d-345913884ba9",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "36e0a970-cd92-7859-14d4-1579f3d90ed5",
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
        "x": 1105.26923828125,
        "y": 292
      },
      {
        "x": 1121.0047753906251,
        "y": 292
      },
      {
        "x": 1121.0047753906251,
        "y": 284.5
      },
      {
        "x": 1136.7403125,
        "y": 284.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fc9199e3-cd32-d875-ec19-0e4815ab8152",
      "port": "out1"
    },
    "target": {
      "node": "26f29c63-3f0d-c3ff-0c77-ccee847104ed",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f74b29f4-e139-245b-d466-ba8f6548bff1",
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
        "x": 808.62109375,
        "y": 243.9999998
      },
      {
        "x": 931.76171875,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "73fc6100-6dbf-c161-f4d9-7128d5b27b99",
      "port": "errorOut"
    },
    "target": {
      "node": "bbdb9d5c-df0e-ee28-f24d-345913884ba9",
      "port": "errorIn"
    }
  }
],

    setPersistentAttributes: function(memento){
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);
    },

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAQAElEQVR4AeydC7BVUxjHvxOZXnopano/1ORRpCJTzZQKPRSS9EBKM4VRysh7hogKFWWG4hLy6IUUJWpiJkkvMiTpPTWK3qUi97ecvZ1z7j7nnnPP2efsve9356691vrW+7/+e61vrb3P2iVO658i4CICJUT/FAEXEVCCuQiuZi2iBFMWuIqAEsxVeDVzJZhywFUElGCuwuti5j7JOi2CXXrppaIm+Bikw+W0CJZOwZq2eCCQEYKtWbNG1AQPg0zcAhkhWCYqonkEEwElWDD71TOtUoJ5piuCWRElWIF+VUEmEVCCZRJNzasAAkqwApCoIJMIKMEyiabmVQABJVgBSFSQSQQ8S7DnnntOSpcuXahp1KiR7N69O5OY5DSvTz75xLQZO6cVyVDhniWY1T6edd5xxx0Sz/Tu3VtKlSplRVfbYwhkk2BFavqNN94oU6ZMiWvGjBkjFStWLFLemsh9BDxPMPch0BLcRCAwBDt58qT069fP6C+vvvpqFGbz5s2TsmXLmnDiEXjw4EF5+OGHpX79+iYN+l6VKlVk2LBhsmfPHqIYw0P8c845R8jj5ZdftuNXr15dJk2aJH/99Zd89tln0qxZM5NP5cqV5emnnxarHDJBnyL/999/X+6//34pX768iUsa8j19+jTREpqdO3eaullpKf+RRx6RI0eOJEyX68DAEKxkyZLyxBNPSLVq1UwH//rrrwbbrVu3ykMPPSR16tQxcuL9/vvv0rlzZ5k4caJcc8018uabbwrkueyyy+T11183HXns2DGT3rqMGzfO5D9kyBB56aWXBCKNHj1aBgwYIAMHDpSbb77Z5FGvXj158sknJS8vz0pq28OHDzdlUR/yOHXqlNxyyy0yefJkO46TY/Xq1XL55ZfLW2+9JXfeeafJo0uXLsJC6KabbpIDBw44JfOEzPME4y7l7o9nGB0sJBs0aGBIxKpywoQJcvToUXnqqacEkjGqQDLifvPNN7Jp0yYhztSpU4VOuv3222X+/PnSvXt3Wb58ufzyyy9Etc22bdvMSAWpBg0aJIySZ555ppF98MEHhsTkMWvWLDnvvPNkwYIFcvz4cTs9DkYq6mvlQTmQGoJt2bKFKAUMRKcN2EuWLLFJNX36dJkxY4YsXbpUXnzxxQLpvCLwPMEKW0XWqlUrCstevXrJDTfcYO7y++67z9z1dHzXrl3teN26dZO9e/fK0KFDbRkORjdGir///lswyCzTtm1bueCCCyyvmSqZplq0aCFNmza15UyzEJ2pixHKDsh3MPoRP99p/hkF7777btm1a5d8/vnnRhZ7+emnnwyJWOxEpiVex44dzRvFCxculP379yPynPE8wQA20SoysnNBF5IwVZ577rnyxhtvCPtkTEnICY80jDAbNmwQawSCRI899lhkFNuNDseIZQvCDgherly5sE8kFArJGWecIU5/rVq1KiBu3LixlClTRr777rsCYQggHyPxiRMnBH1t7ty5YpnFixebGwH97M8//yS6OyaNXD1PsKK0rXbt2tK+fXuT9MILLxTIZjzhCwr4Cy+8YOSMCrfeeqvRqypVqiSdOnUKx4q2mjRpEi0I+yBdKBQK++JbTPHoh/FiUCenMEYw5O+995707ds3ylDvdevWyaFDh3QEA6RsmQ8//FDeffddofO52/FHlp2Xl2d0pubNmwv6GHc/q8qPPvrIrAYj42bKjQ6Fbhib3z///CPoZhUqVIgNMv6GDRsaGz2LPJzMvn37zFRpInrsErgRDIWeaY6pEb0GGz9ysGdaRAFnRGEVxhRbKvwkAJ1p48aNRHPFWKNRZOYsJiBNy5YtI8W2u2rVquZGWblypSGiHZDvQO9q166dXHXVVQLJ8kWe+w8UwZhmWHGxImP1icKOjR854YxqEAr34cOHozoEnQbyoe/Q6VGBGfAwcrIatbJiocHIxKKgTZs2ljjK5gZo3bq1zJ49W1asWGGHMerNnDlTvv32W7PIYMFgB3rI4XmCAexdd90licz69esNpEyF7BVdf/310qNHDyPDxo+ccAjWp08foxzfdttt5hEU0yn6DStQOpSRjGnTZJDBC3tzrPysRcuVV14pa9euFR531axZ07EkFhBssZx11lly9dVXy8iRI82iZPDgwcIqmSl0xIgRZnHhmEGOhZ4nGDvpr732miQy27dvN3tdTIXcyezQW6tGbPzICWeqvO6668w2RokSJWTUqFHCvhYj1qpVq+TZZ581UxLlZrpvGMEg/IMPPmjKZZuDabxnz54Ji2IhQt369+9v9t9Q7ln5Dhw40GxvsKhJmEEOAz1LMO5UOj0Zwx4Xm6g//vij7NixI2q/CmzZv0JOOPFCoZAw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",

});
