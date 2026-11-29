/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Display.ShiftOutCounter - same program as official Arduino example ShftOut11 (shiftOut tutorial, Hello World).
 *  Counts 0..255 and shows number on 8 LEDs connected to 74HC595 shift register: latch LOW, shiftOut(MSBFIRST), latch HIGH, 500 ms.
 *  Wiring: 74HC595: DS (14) to pin 11, SH_CP (11) to pin 12, ST_CP (12) to pin 8, VCC (16) and MR (10) to 5V, GND (8) and OE (13) to GND, Q0..Q7 -> 220 ohm -> LEDs -> GND.
 *  Expected: LEDs show binary count, one step every 500 ms.
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Display.ShiftOutCounter = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Display.ShiftOutCounter",

    docString: "<b>ShiftOutCounter</b> - Arduino example (ShftOut11 (shiftOut tutorial, Hello World))<br/>Counts 0..255 and shows number on 8 LEDs connected to 74HC595 shift register: latch LOW, shiftOut(MSBFIRST), latch HIGH, 500 ms.<ul><li><i>Wiring:</i> 74HC595: DS (14) to pin 11, SH_CP (11) to pin 12, ST_CP (12) to pin 8, VCC (16) and MR (10) to 5V, GND (8) and OE (13) to GND, Q0..Q7 -> 220 ohm -> LEDs -> GND.</li><li><i>Expected:</i> LEDs show binary count, one step every 500 ms.</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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

        // Rectangle
        shape = this.canvas.paper.path('M7,21L16,21L16,35L7,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":11.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M17,21L26,21L26,35L17,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'0');
        shape.attr({"x":21.5,"y":29.0,"text-anchor":"middle","text":"0","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M27,21L36,21L36,35L27,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":31.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Line
        shape = this.canvas.paper.path('M38,28L52,28');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M48,24L52,28L48,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'ShiftOut');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"ShiftOut","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "9db5797f-3dad-ccbb-924a-6adbc5b4fd15",
    "x": 894,
    "y": 50,
    "width": 1215.38671875,
    "height": 336.9999998,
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
        "id": "98723718-d603-92f6-bf96-608307bcccd6",
        "x": 573.6796875,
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
        "id": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2",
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
            "id": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2-in0",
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
            "name": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2-out0",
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
            "name": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2-out0",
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
        "locatorY": 66.91394662724863
      }
    ],
    "ports": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "b70eb1d4-3dd6-08b0-b926-fec8b367cfdc",
    "x": 2034.38671875,
    "y": 351.9999998,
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
    "composite": "9db5797f-3dad-ccbb-924a-6adbc5b4fd15",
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
    "type": "GraphLang.Shapes.Basic.Loop2.ForLoop",
    "id": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "x": 984.34765625,
    "y": 90,
    "width": 1015.0390625,
    "height": 241.9999998,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isLoop": true
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_ForLoop",
    "composite": "9db5797f-3dad-ccbb-924a-6adbc5b4fd15",
    "bgColor": "#F0F0F0",
    "color": "#0000FF",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "c2a528dd-9984-da92-b7b8-f9226d060b4a",
        "x": 480.0087890625,
        "y": -26,
        "width": 47.6845703125,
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
        "text": "ForLoop",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#080808",
        "fontFamily": null,
        "locator": "draw2d.layout.locator.TopLocator"
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "4b86f983-1ce5-3894-867a-c9d435a89f8d",
        "x": -15,
        "y": 185.5,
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
            "id": "4b86f983-1ce5-3894-867a-c9d435a89f8d-in0",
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
            "name": "4b86f983-1ce5-3894-867a-c9d435a89f8d-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "4b86f983-1ce5-3894-867a-c9d435a89f8d-out0",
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
            "name": "4b86f983-1ce5-3894-867a-c9d435a89f8d-out0",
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
        "locatorY": 76.65289262533297
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "d5327375-2598-aed9-b30c-bbaacddd2be6",
    "x": 1815.0390625,
    "y": 247.9999998,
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
    "composite": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "bgColor": "#FFFFFF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "500",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "ac4e0793-ab7d-d8e5-d93e-7a38bf8b74b6",
    "x": 1859.38671875,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.PinState",
    "id": "0df39296-44a7-c1ac-7e74-1d4df00e1697",
    "x": 1583.0390625,
    "y": 259.9999998,
    "width": 35,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "nodeLabel": "externDefinedValue",
      "sourceFigureId": null,
      "optionEditorValues": [
        {
          "value": "HIGH",
          "name": ""
        },
        {
          "value": "LOW",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Constants_PinState",
    "composite": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "HIGH",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "a9004cf5-2659-14d7-f6fd-0db7cd03b7b9",
    "x": 1666.0390625,
    "y": 247.9999998,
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
    "composite": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "8",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.digitalWrite",
    "id": "c406727f-1397-c19b-0d56-e1e6e923113b",
    "x": 1697.0390625,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_digitalWrite",
    "composite": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.BitOrder",
    "id": "b536611e-cbc8-e405-ae45-59d4bde54c4c",
    "x": 1373.701171875,
    "y": 258,
    "width": 61.4482421875,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "nodeLabel": "externDefinedValue",
      "sourceFigureId": null,
      "optionEditorValues": [
        {
          "value": "MSBFIRST",
          "name": ""
        },
        {
          "value": "LSBFIRST",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Constants_BitOrder",
    "composite": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "MSBFIRST",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "d9dba3ba-1173-53fd-8326-9dd9f54cf0d4",
    "x": 1330.02734375,
    "y": 247.9999998,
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
    "composite": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "12",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "5326923e-f812-657f-7d5b-c2c1ec9dcb39",
    "x": 1422.5703125,
    "y": 238.0000002,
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
    "composite": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "11",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Advanced.shiftOut",
    "id": "ee975410-ef9f-5b4a-15c8-cc613b56f0ea",
    "x": 1459.0390625,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Advanced_shiftOut",
    "composite": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.PinState",
    "id": "8914a796-8a52-24ca-b342-126cbddf7a64",
    "x": 1048.34765625,
    "y": 259.9999998,
    "width": 35,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "nodeLabel": "externDefinedValue",
      "sourceFigureId": null,
      "optionEditorValues": [
        {
          "value": "HIGH",
          "name": ""
        },
        {
          "value": "LOW",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Constants_PinState",
    "composite": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "LOW",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "a407636f-fccb-bf0f-d73d-a5ab5b70d6ac",
    "x": 1127.36328125,
    "y": 247.9999998,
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
    "composite": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "8",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.digitalWrite",
    "id": "4c0dc9bf-1f38-f00f-6b88-bcf4e922d557",
    "x": 1158.36328125,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_digitalWrite",
    "composite": "fdd420c5-8624-618a-6ffc-fac3275db15a",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "fc231ecc-5473-334f-bd42-446547f1b879",
    "x": 940,
    "y": 102.19999998,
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
    "composite": "9db5797f-3dad-ccbb-924a-6adbc5b4fd15",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "256",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.pinMode",
    "id": "d9041f8d-7b10-cd21-24b1-c0268634dd27",
    "x": 198,
    "y": 240,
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
    "id": "4b8d82f9-707a-02b3-5b8f-745fc085ad28",
    "x": 167,
    "y": 247.9999998,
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
    "text": "8",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Constants.PinMode",
    "id": "6d2688d5-7436-cd1e-7d79-014cc71801a1",
    "x": 44,
    "y": 259.9999998,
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
    "id": "e393bcf3-832e-569b-487f-e823ddb9beb6",
    "x": 476,
    "y": 240,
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
    "id": "39706794-6628-55bc-9fc9-6dedf79642ea",
    "x": 438.326171875,
    "y": 247.9999998,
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
    "text": "12",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Constants.PinMode",
    "id": "87d8b173-7e70-e8d6-2495-c17604791e37",
    "x": 322,
    "y": 259.9999998,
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
    "id": "8eda44c9-9a92-2139-cdc1-0749335df47c",
    "x": 754,
    "y": 240,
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
    "id": "2505ccb4-c43c-7b8a-d529-a22a54ae29b8",
    "x": 717.53125,
    "y": 247.9999998,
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
    "text": "11",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Constants.PinMode",
    "id": "f2d02541-3206-c4a2-a076-959a5492349d",
    "x": 600,
    "y": 259.9999998,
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
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2",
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
        "id": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2-in0",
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
        "name": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2-out0",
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
        "name": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2-out0",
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
    "id": "4b86f983-1ce5-3894-867a-c9d435a89f8d",
    "x": -15,
    "y": 185.5,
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
        "id": "4b86f983-1ce5-3894-867a-c9d435a89f8d-in0",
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
        "name": "4b86f983-1ce5-3894-867a-c9d435a89f8d-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "4b86f983-1ce5-3894-867a-c9d435a89f8d-out0",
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
        "name": "4b86f983-1ce5-3894-867a-c9d435a89f8d-out0",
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
    "id": "d79466db-d686-55f4-eb54-2a67a61e9525",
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
        "x": 1559.0390625,
        "y": 289.9999998
      },
      {
        "x": 1628.0390625,
        "y": 289.9999998
      },
      {
        "x": 1628.0390625,
        "y": 283.9999998
      },
      {
        "x": 1697.0390625,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "ee975410-ef9f-5b4a-15c8-cc613b56f0ea",
      "port": "errorOut"
    },
    "target": {
      "node": "c406727f-1397-c19b-0d56-e1e6e923113b",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a57fc98c-c49a-647c-71ec-2f767c523ed1",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "4b86f983-1ce5-3894-867a-c9d435a89f8d",
      "sourcePortName": "4b86f983-1ce5-3894-867a-c9d435a89f8d-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 999.34765625,
        "y": 283
      },
      {
        "x": 1078.85546875,
        "y": 283
      },
      {
        "x": 1078.85546875,
        "y": 283.9999998
      },
      {
        "x": 1158.36328125,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fdd420c5-8624-618a-6ffc-fac3275db15a",
      "port": "4b86f983-1ce5-3894-867a-c9d435a89f8d-out0"
    },
    "target": {
      "node": "4c0dc9bf-1f38-f00f-6b88-bcf4e922d557",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "4ee94ad5-d673-1a89-cd22-2db19bb8e9fd",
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
        "x": 298,
        "y": 283.9999998
      },
      {
        "x": 476,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d9041f8d-7b10-cd21-24b1-c0268634dd27",
      "port": "errorOut"
    },
    "target": {
      "node": "e393bcf3-832e-569b-487f-e823ddb9beb6",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1cf9f134-4e0f-f11f-6691-16017e125480",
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
        "x": 1846.9041015625,
        "y": 259.9999998
      },
      {
        "x": 1859.38671875,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d5327375-2598-aed9-b30c-bbaacddd2be6",
      "port": "out1"
    },
    "target": {
      "node": "ac4e0793-ab7d-d8e5-d93e-7a38bf8b74b6",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "767a2bc1-1f8a-ea10-9d0a-014ffd0efff8",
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
        "x": 1683.8890625,
        "y": 259.9999998
      },
      {
        "x": 1697.0390625,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "a9004cf5-2659-14d7-f6fd-0db7cd03b7b9",
      "port": "out1"
    },
    "target": {
      "node": "c406727f-1397-c19b-0d56-e1e6e923113b",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e7861b62-3e9e-3679-431b-a04751f8c8d9",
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
        "x": 1445.2988430730582,
        "y": 268.60043356950547
      },
      {
        "x": 1452.1689527865292,
        "y": 268.60043356950547
      },
      {
        "x": 1452.1689527865292,
        "y": 270
      },
      {
        "x": 1459.0390625,
        "y": 270
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b536611e-cbc8-e405-ae45-59d4bde54c4c",
      "port": "out1"
    },
    "target": {
      "node": "ee975410-ef9f-5b4a-15c8-cc613b56f0ea",
      "port": "bitOrder"
    }
  },
  {
    "type": "HoverConnection",
    "id": "036c973b-08ef-385b-eb46-cba608ebd85a",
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
        "x": 1446.1625,
        "y": 250.0000002
      },
      {
        "x": 1459.0390625,
        "y": 250.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5326923e-f812-657f-7d5b-c2c1ec9dcb39",
      "port": "out1"
    },
    "target": {
      "node": "ee975410-ef9f-5b4a-15c8-cc613b56f0ea",
      "port": "dataPin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2b029895-a6b8-872a-e0ed-f3553e5684c8",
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
        "x": 1145.21328125,
        "y": 259.9999998
      },
      {
        "x": 1158.36328125,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "a407636f-fccb-bf0f-d73d-a5ab5b70d6ac",
      "port": "out1"
    },
    "target": {
      "node": "4c0dc9bf-1f38-f00f-6b88-bcf4e922d557",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "03539d35-d5dd-4ee3-6535-30f6f31101fd",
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
        "x": 660.218493065143,
        "y": 270.6004333695055
      },
      {
        "x": 707.1092465325714,
        "y": 270.6004333695055
      },
      {
        "x": 707.1092465325714,
        "y": 271.9999998
      },
      {
        "x": 754,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f2d02541-3206-c4a2-a076-959a5492349d",
      "port": "out1"
    },
    "target": {
      "node": "8eda44c9-9a92-2139-cdc1-0749335df47c",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ff34fb9a-8003-36bd-27aa-58dba590f701",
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
        "x": 382.218493065143,
        "y": 270.6004333695055
      },
      {
        "x": 429.1092465325715,
        "y": 270.6004333695055
      },
      {
        "x": 429.1092465325715,
        "y": 271.9999998
      },
      {
        "x": 476,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "87d8b173-7e70-e8d6-2495-c17604791e37",
      "port": "out1"
    },
    "target": {
      "node": "e393bcf3-832e-569b-487f-e823ddb9beb6",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "947049bb-dc98-4308-3bfd-fb67681a69a3",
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
        "x": 104.21849306514297,
        "y": 270.6004333695055
      },
      {
        "x": 151.1092465325715,
        "y": 270.6004333695055
      },
      {
        "x": 151.1092465325715,
        "y": 271.9999998
      },
      {
        "x": 198,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6d2688d5-7436-cd1e-7d79-014cc71801a1",
      "port": "out1"
    },
    "target": {
      "node": "d9041f8d-7b10-cd21-24b1-c0268634dd27",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f5c74dce-3e21-050a-c559-bf8bfa2880f6",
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
        "x": 184.85,
        "y": 259.9999998
      },
      {
        "x": 198,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "4b8d82f9-707a-02b3-5b8f-745fc085ad28",
      "port": "out1"
    },
    "target": {
      "node": "d9041f8d-7b10-cd21-24b1-c0268634dd27",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9e392229-fdfd-25c3-55ad-e31fa12344c8",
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
        "x": 463.18369140625,
        "y": 259.9999998
      },
      {
        "x": 476,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "39706794-6628-55bc-9fc9-6dedf79642ea",
      "port": "out1"
    },
    "target": {
      "node": "e393bcf3-832e-569b-487f-e823ddb9beb6",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e09a1749-1c99-bfc7-89e2-ef909108b4fb",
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
        "x": 741.1234375,
        "y": 259.9999998
      },
      {
        "x": 754,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "2505ccb4-c43c-7b8a-d529-a22a54ae29b8",
      "port": "out1"
    },
    "target": {
      "node": "8eda44c9-9a92-2139-cdc1-0749335df47c",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "098640fc-a34c-8e1d-3029-254bdf4c3fbd",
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
        "x": 1086.493876140875,
        "y": 270.6004333695055
      },
      {
        "x": 1122.4285786954374,
        "y": 270.6004333695055
      },
      {
        "x": 1122.4285786954374,
        "y": 271.9999998
      },
      {
        "x": 1158.36328125,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8914a796-8a52-24ca-b342-126cbddf7a64",
      "port": "out1"
    },
    "target": {
      "node": "4c0dc9bf-1f38-f00f-6b88-bcf4e922d557",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9776a8a9-96ae-d01f-317a-5ff916a2dff3",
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
        "x": 1354.88486328125,
        "y": 259.9999998
      },
      {
        "x": 1459.0390625,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d9dba3ba-1173-53fd-8326-9dd9f54cf0d4",
      "port": "out1"
    },
    "target": {
      "node": "ee975410-ef9f-5b4a-15c8-cc613b56f0ea",
      "port": "clockPin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6601a86a-8cf0-797f-96ef-cc7345023f72",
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
        "x": 1623.1847245434287,
        "y": 270.6004333695055
      },
      {
        "x": 1660.1118935217144,
        "y": 270.6004333695055
      },
      {
        "x": 1660.1118935217144,
        "y": 271.9999998
      },
      {
        "x": 1697.0390625,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "0df39296-44a7-c1ac-7e74-1d4df00e1697",
      "port": "out1"
    },
    "target": {
      "node": "c406727f-1397-c19b-0d56-e1e6e923113b",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "078de485-89b3-e9b5-6283-6bc2cd0317bc",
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
        "x": 1004.6484375,
        "y": 114.19999998
      },
      {
        "x": 1231.84375,
        "y": 114.19999998
      },
      {
        "x": 1231.84375,
        "y": 280.0000002
      },
      {
        "x": 1459.0390625,
        "y": 280.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fdd420c5-8624-618a-6ffc-fac3275db15a",
      "port": "iterationTerminalOutput"
    },
    "target": {
      "node": "ee975410-ef9f-5b4a-15c8-cc613b56f0ea",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0c18c146-05d7-1487-99b4-69cf99c44447",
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
        "x": 971.8650390625,
        "y": 114.19999998
      },
      {
        "x": 977.2423828125,
        "y": 114.19999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fc231ecc-5473-334f-bd42-446547f1b879",
      "port": "out1"
    },
    "target": {
      "node": "fdd420c5-8624-618a-6ffc-fac3275db15a",
      "port": "iterationTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "67f8ae08-19ab-aa6c-9773-d95cb6a0a398",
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
        "x": 2072.89423828125,
        "y": 363.9999998
      },
      {
        "x": 2085.0635449218753,
        "y": 363.9999998
      },
      {
        "x": 2085.0635449218753,
        "y": 353.29999982
      },
      {
        "x": 2097.2328515625,
        "y": 353.29999982
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b70eb1d4-3dd6-08b0-b926-fec8b367cfdc",
      "port": "out1"
    },
    "target": {
      "node": "9db5797f-3dad-ccbb-924a-6adbc5b4fd15",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d080b2bb-d2d9-4fc5-104c-f0958320597a",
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
        "x": 576,
        "y": 283.9999998
      },
      {
        "x": 754,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e393bcf3-832e-569b-487f-e823ddb9beb6",
      "port": "errorOut"
    },
    "target": {
      "node": "8eda44c9-9a92-2139-cdc1-0749335df47c",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b8b6adb8-451f-a7ee-03d3-c5bc9fdcf823",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2",
      "targetPortName": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 854,
        "y": 283.9999998
      },
      {
        "x": 866.5,
        "y": 283.9999998
      },
      {
        "x": 866.5,
        "y": 283
      },
      {
        "x": 879,
        "y": 283
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8eda44c9-9a92-2139-cdc1-0749335df47c",
      "port": "errorOut"
    },
    "target": {
      "node": "9db5797f-3dad-ccbb-924a-6adbc5b4fd15",
      "port": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0db2f54b-4f35-a482-424a-6e218c6ab1e7",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2",
      "sourcePortName": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2-out0",
      "targetTunnel": "4b86f983-1ce5-3894-867a-c9d435a89f8d",
      "targetPortName": "4b86f983-1ce5-3894-867a-c9d435a89f8d-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 909,
        "y": 283
      },
      {
        "x": 969.34765625,
        "y": 283
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "9db5797f-3dad-ccbb-924a-6adbc5b4fd15",
      "port": "b9a3976c-0cf6-549d-7ac1-06bb4f4099e2-out0"
    },
    "target": {
      "node": "fdd420c5-8624-618a-6ffc-fac3275db15a",
      "port": "4b86f983-1ce5-3894-867a-c9d435a89f8d-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f816b162-9b82-6809-7c1e-d3769e475fb2",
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
        "x": 1258.36328125,
        "y": 283.9999998
      },
      {
        "x": 1358.701171875,
        "y": 283.9999998
      },
      {
        "x": 1358.701171875,
        "y": 289.9999998
      },
      {
        "x": 1459.0390625,
        "y": 289.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "4c0dc9bf-1f38-f00f-6b88-bcf4e922d557",
      "port": "errorOut"
    },
    "target": {
      "node": "ee975410-ef9f-5b4a-15c8-cc613b56f0ea",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ef74ea7c-64fe-cb44-8d6c-2914583e066c",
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
        "x": 1797.0390625,
        "y": 283.9999998
      },
      {
        "x": 1859.38671875,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c406727f-1397-c19b-0d56-e1e6e923113b",
      "port": "errorOut"
    },
    "target": {
      "node": "ac4e0793-ab7d-d8e5-d93e-7a38bf8b74b6",
      "port": "error_in"
    }
  }
],

    setPersistentAttributes: function(memento){
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);
    },

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAQAElEQVR4AeydB8wURRTH32EJirH3hi0qkmgQSySW2NDYK1hRFDWWRLHEGo09WAL2GBuixi5qrAiEkhB6Syih9xIg9N7kN96s++233/Hd7e7t7N4jvJvZNzNv3rz577T77k2TrfpPLZCgBZqI/lMLJGgBBViCxlXRIgowRUGiFlCAJWpeFa4AUwwkagEFWKLmTVB4RkRHAlirVq1EKf82iILlSACLUrGWrQ0LxAKwUaNGiVL+bBDHKxALwOJQRGXk0wIKsHz2qzOtUoA50xX5VEQBVq9flRGnBRRgcVpTZdWzgAKsnkmUEacFFGBxWlNl1bOAAqyeSZQRpwWcBdibb74pu+yyy3bp2GOPlQULFsRpk1Rl/f7776bNhKkqElPlzgLMto/vOu+44w5piNq1aydNmza12TV0zALVBFhFTb/22mvlvffea5Beeukl2XPPPSuSrYWSt4DzAEveBFpDkhbIDcA2btwoN998s1m/fPTRR3Vs9vPPP0uzZs1MOvlIXLFihTz99NNy1FFHmTKs9/bdd1+57777ZOHChWQxxJf4++yzjyDjgw8+8PIfdNBB8tZbb8n69evl77//lpNOOsnI2XvvveWVV14RWw9CWE8h/7vvvpPHHntMdt99d5OXMsjdunUr2UrS3LlzjW62LPU/88wzsnr16pLl0k7MDcB22mkneeGFF+TAAw80HTx16lRj25kzZ8pTTz0lzZs3N3zyLVq0SNq2bSvdunWTiy++WHr06CGAp3Xr1vLZZ5+Zjly7dq0pbz9ee+01I//uu++Wd999VwDSE088Ibfeeqt07NhR2rdvb2QceeSR8uKLL0r37t1tUS986KGHTF3og4xNmzbJjTfeKG+//baXJywycuRIOf300+XLL7+Uu+66y8i45JJLhI3Q9ddfL8uXLw8r5gTPeYDxlvL2N0SMDtaSRx99tAERu8o33nhD1qxZIy+//LIAMkYVQEbeIUOGyJQpU4Q877//vtBJt99+u/z2229y+eWXy8CBA2Xy5Mlk9WjWrFlmpAJUd955pzBK7rjjjob3/fffGxAj44cffpADDjhA/vjjD1m3bp1XnggjFfpaGdQDqAHYjBkzyFKPADptIOzTp48Hqk8++US++OIL6devn7zzzjv1yrnCcB5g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",

});
