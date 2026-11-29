/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Digital.tonePitchFollower - same program as official Arduino example 02.Digital/tonePitchFollower.
 *  Plays pitch on speaker following analog input: frequency = map(analogRead(A0), 400, 1000, 120, 1500).
 *  Wiring: 8 ohm speaker with 100 ohm resistor on pin 9 (or passive buzzer), photoresistor between 5V and A0 with 4.7k resistor from A0 to GND (potentiometer works too).
 *  Expected: Tone changes with light (or potentiometer), Serial Monitor 9600 baud prints sensor value.
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Digital.tonePitchFollower = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Digital.tonePitchFollower",

    docString: "<b>tonePitchFollower</b> - Arduino example (02.Digital/tonePitchFollower)<br/>Plays pitch on speaker following analog input: frequency = map(analogRead(A0), 400, 1000, 120, 1500).<ul><li><i>Wiring:</i> 8 ohm speaker with 100 ohm resistor on pin 9 (or passive buzzer), photoresistor between 5V and A0 with 4.7k resistor from A0 to GND (potentiometer works too).</li><li><i>Expected:</i> Tone changes with light (or potentiometer), Serial Monitor 9600 baud prints sensor value.</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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
        shape = this.canvas.paper.path('M10,24L16,24L24,17L24,41L16,34L10,34Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M30,23L33,29L30,35');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M36,19L40,29L36,39');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M42,16L47,29L42,42');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Pitch');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Pitch","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "x": 229.021484375,
    "y": 30,
    "width": 962.408203125,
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
        "id": "546dc8d4-cec8-6ce3-49ea-12bec43bb392",
        "x": 447.1904296875,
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
        "id": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135",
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
            "id": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135-in0",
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
            "name": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135-out0",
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
            "name": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135-out0",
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
    "id": "e9264483-cc7b-8ae5-ebb5-8785e219c05b",
    "x": 1116.4296875,
    "y": 300,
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
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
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
    "id": "fdfa7bbb-7c60-866e-aec9-fe84da12bb80",
    "x": 950.7421875,
    "y": 227.9999998,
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
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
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
    "id": "d5f1f96c-5c83-843a-31d7-946ac67fa1cd",
    "x": 981.4296875,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "7419a270-ed3f-d607-77bb-44a6c135838e",
    "x": 795.068359375,
    "y": 244,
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
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "10",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "15110419-a4a2-7cc4-42a5-545a004d27a6",
    "x": 801.7421875,
    "y": 220,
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
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "9",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Advanced.tone",
    "id": "c08e1e29-8309-6157-4c7d-43baec1e36c4",
    "x": 832.7421875,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Advanced_tone",
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "74f68c90-175a-a8cf-bee6-f8771530b296",
    "x": 575.025390625,
    "y": 167.9999998,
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
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1500",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "b3b6fc72-1ca3-3052-225e-0d1dbb541e87",
    "x": 632.720703125,
    "y": 158.0000002,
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
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "120",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "1d879927-ca7a-1dda-50f2-1f0b61b24715",
    "x": 575.025390625,
    "y": 148,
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
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1000",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "7d160005-9d41-a358-06f3-5c70dd45737e",
    "x": 632.720703125,
    "y": 137.9999998,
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
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "400",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Math.map",
    "id": "6cd96a47-8324-c8ae-60e8-9f64d4c57bcc",
    "x": 677.068359375,
    "y": 130,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Math_map",
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "9c9b5fdc-9ca9-f064-32a5-681a79723a6a",
    "x": 457.025390625,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.ArduinoAnalogPin",
    "id": "d1c6afd2-a59c-d216-6d95-4e7be72fbd5a",
    "x": 273.021484375,
    "y": 227.9999998,
    "width": 10,
    "height": 10,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "nodeLabel": "externDefinedValue",
      "sourceFigureId": null,
      "optionEditorValues": [
        {
          "value": "A0",
          "name": ""
        },
        {
          "value": "A1",
          "name": ""
        },
        {
          "value": "A2",
          "name": ""
        },
        {
          "value": "A3",
          "name": ""
        },
        {
          "value": "A4",
          "name": ""
        },
        {
          "value": "A5",
          "name": ""
        },
        {
          "value": "A6",
          "name": ""
        },
        {
          "value": "A7",
          "name": ""
        },
        {
          "value": "A8",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Constants_ArduinoAnalogPin",
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "A0",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Analog.analogRead",
    "id": "b90ada95-6034-42a6-664e-9db34ae655ac",
    "x": 313.025390625,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Analog_analogRead",
    "composite": "91b6315c-d7a8-a5e7-4481-83edc1854861",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.begin",
    "id": "c470ca56-faa6-c92e-37d8-ea06555840e5",
    "x": 89.021484375,
    "y": 220,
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
    "id": "daf08e57-6b1f-0b2c-65c0-ca98994c610d",
    "x": 38,
    "y": 227.9999998,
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
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135",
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
        "id": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135-in0",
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
        "name": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135-out0",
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
        "name": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135-out0",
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
    "id": "9666141b-f3c0-27e1-8f8e-c7ddd3353a69",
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
        "x": 557.025390625,
        "y": 263.9999998
      },
      {
        "x": 694.8837890625,
        "y": 263.9999998
      },
      {
        "x": 694.8837890625,
        "y": 268
      },
      {
        "x": 832.7421875,
        "y": 268
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "9c9b5fdc-9ca9-f064-32a5-681a79723a6a",
      "port": "errorOut"
    },
    "target": {
      "node": "c08e1e29-8309-6157-4c7d-43baec1e36c4",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c12ad587-6f56-d9bf-d5f6-5c71416facd1",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135",
      "sourcePortName": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 244.021484375,
        "y": 263
      },
      {
        "x": 278.5234375,
        "y": 263
      },
      {
        "x": 278.5234375,
        "y": 263.9999998
      },
      {
        "x": 313.025390625,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "91b6315c-d7a8-a5e7-4481-83edc1854861",
      "port": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135-out0"
    },
    "target": {
      "node": "b90ada95-6034-42a6-664e-9db34ae655ac",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d297412b-b5de-fe0f-8d18-18d3a9f43df9",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135",
      "targetPortName": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 189.021484375,
        "y": 263.9999998
      },
      {
        "x": 201.521484375,
        "y": 263.9999998
      },
      {
        "x": 201.521484375,
        "y": 263
      },
      {
        "x": 214.021484375,
        "y": 263
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c470ca56-faa6-c92e-37d8-ea06555840e5",
      "port": "errorOut"
    },
    "target": {
      "node": "91b6315c-d7a8-a5e7-4481-83edc1854861",
      "port": "d6e46ad5-0bca-e4d0-35c1-cb0e71fe2135-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "20f5e4f3-2850-bf5b-1e5a-ecabdaf01657",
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
        "x": 1154.93720703125,
        "y": 312
      },
      {
        "x": 1168.3714062499998,
        "y": 312
      },
      {
        "x": 1168.3714062499998,
        "y": 304.5
      },
      {
        "x": 1181.80560546875,
        "y": 304.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e9264483-cc7b-8ae5-ebb5-8785e219c05b",
      "port": "out1"
    },
    "target": {
      "node": "91b6315c-d7a8-a5e7-4481-83edc1854861",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1cdb4bd2-8a1e-712c-e65c-b32164212961",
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
        "x": 777.068359375,
        "y": 140.0000002
      },
      {
        "x": 804.9052734375,
        "y": 140.0000002
      },
      {
        "x": 804.9052734375,
        "y": 244
      },
      {
        "x": 832.7421875,
        "y": 244
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6cd96a47-8324-c8ae-60e8-9f64d4c57bcc",
      "port": "result"
    },
    "target": {
      "node": "c08e1e29-8309-6157-4c7d-43baec1e36c4",
      "port": "frequency"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2998d0e9-901a-9eb2-816c-64507de0b8fa",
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
        "x": 819.5921875,
        "y": 232
      },
      {
        "x": 832.7421875,
        "y": 232
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "15110419-a4a2-7cc4-42a5-545a004d27a6",
      "port": "out1"
    },
    "target": {
      "node": "c08e1e29-8309-6157-4c7d-43baec1e36c4",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "fce3eb64-c489-260b-9c8a-fba3dcb06198",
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
        "x": 613.89794921875,
        "y": 179.9999998
      },
      {
        "x": 677.068359375,
        "y": 179.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "74f68c90-175a-a8cf-bee6-f8771530b296",
      "port": "out1"
    },
    "target": {
      "node": "6cd96a47-8324-c8ae-60e8-9f64d4c57bcc",
      "port": "toHigh"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0eafac47-954a-7a7d-3df2-c079c3ab0a7b",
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
        "x": 613.89794921875,
        "y": 160
      },
      {
        "x": 677.068359375,
        "y": 160
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "1d879927-ca7a-1dda-50f2-1f0b61b24715",
      "port": "out1"
    },
    "target": {
      "node": "6cd96a47-8324-c8ae-60e8-9f64d4c57bcc",
      "port": "fromHigh"
    }
  },
  {
    "type": "HoverConnection",
    "id": "81012fcd-8a23-9022-189d-4f14e90a75ed",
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
        "y": 239.9999998
      },
      {
        "x": 89.021484375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "daf08e57-6b1f-0b2c-65c0-ca98994c610d",
      "port": "out1"
    },
    "target": {
      "node": "c470ca56-faa6-c92e-37d8-ea06555840e5",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "78e2b5cd-cd6d-12d9-adb3-5e143cdc93de",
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
        "x": 299.1200851780375,
        "y": 238.6004333695055
      },
      {
        "x": 306.07273790151874,
        "y": 238.6004333695055
      },
      {
        "x": 306.07273790151874,
        "y": 239.9999998
      },
      {
        "x": 313.025390625,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d1c6afd2-a59c-d216-6d95-4e7be72fbd5a",
      "port": "out1"
    },
    "target": {
      "node": "b90ada95-6034-42a6-664e-9db34ae655ac",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d2bbd438-39fc-2a70-f34c-e29cc1d4d844",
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
        "x": 664.5857421875,
        "y": 149.9999998
      },
      {
        "x": 677.068359375,
        "y": 149.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7d160005-9d41-a358-06f3-5c70dd45737e",
      "port": "out1"
    },
    "target": {
      "node": "6cd96a47-8324-c8ae-60e8-9f64d4c57bcc",
      "port": "fromLow"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d75a6334-1e39-2755-18c8-5a8d44fd2b3d",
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
        "x": 664.5857421875,
        "y": 170.0000002
      },
      {
        "x": 677.068359375,
        "y": 170.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b3b6fc72-1ca3-3052-225e-0d1dbb541e87",
      "port": "out1"
    },
    "target": {
      "node": "6cd96a47-8324-c8ae-60e8-9f64d4c57bcc",
      "port": "toLow"
    }
  },
  {
    "type": "HoverConnection",
    "id": "679441d9-2fa7-8bfd-ebe6-7ec2799ae2ef",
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
        "x": 413.025390625,
        "y": 239.9999998
      },
      {
        "x": 457.025390625,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b90ada95-6034-42a6-664e-9db34ae655ac",
      "port": "value"
    },
    "target": {
      "node": "9c9b5fdc-9ca9-f064-32a5-681a79723a6a",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "54e510ee-20bb-b087-b670-bbaf6e2a9d13",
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
        "x": 413.025390625,
        "y": 239.9999998
      },
      {
        "x": 545.046875,
        "y": 239.9999998
      },
      {
        "x": 545.046875,
        "y": 140.0000002
      },
      {
        "x": 677.068359375,
        "y": 140.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b90ada95-6034-42a6-664e-9db34ae655ac",
      "port": "value"
    },
    "target": {
      "node": "6cd96a47-8324-c8ae-60e8-9f64d4c57bcc",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ee650096-808a-2263-4756-5e7dddaa348d",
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
        "x": 819.92587890625,
        "y": 256
      },
      {
        "x": 832.7421875,
        "y": 256
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7419a270-ed3f-d607-77bb-44a6c135838e",
      "port": "out1"
    },
    "target": {
      "node": "c08e1e29-8309-6157-4c7d-43baec1e36c4",
      "port": "duration"
    }
  },
  {
    "type": "HoverConnection",
    "id": "034cb7b7-14ea-38bc-bddd-2058ef66db7f",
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
        "x": 968.2640625,
        "y": 239.9999998
      },
      {
        "x": 981.4296875,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fdfa7bbb-7c60-866e-aec9-fe84da12bb80",
      "port": "out1"
    },
    "target": {
      "node": "d5f1f96c-5c83-843a-31d7-946ac67fa1cd",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d376690d-61fb-f1bd-62b5-2184d0a0f031",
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
        "x": 413.025390625,
        "y": 263.9999998
      },
      {
        "x": 457.025390625,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b90ada95-6034-42a6-664e-9db34ae655ac",
      "port": "errorOut"
    },
    "target": {
      "node": "9c9b5fdc-9ca9-f064-32a5-681a79723a6a",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0107023d-e32d-2ddc-7c7e-907bf390e7d5",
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
        "x": 932.7421875,
        "y": 268
      },
      {
        "x": 957.0859375,
        "y": 268
      },
      {
        "x": 957.0859375,
        "y": 263.9999998
      },
      {
        "x": 981.4296875,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c08e1e29-8309-6157-4c7d-43baec1e36c4",
      "port": "errorOut"
    },
    "target": {
      "node": "d5f1f96c-5c83-843a-31d7-946ac67fa1cd",
      "port": "error_in"
    }
  }
],

    setPersistentAttributes: function(memento){
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);
    },

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAQAElEQVR4AeydC/BN1RfH14l/hUaFxEhRIhqpqCZTRm+pRC8ViaJSKqX0ED2oGaQQ1SQheugpPUzPYZQekh5SCVGRJkpED9HfZ89vH/ue3733d+659/zuOeduY//2e5991v7etddee+19dvrP/rMUCJECO4n9ZykQIgUswEIkrm1axALMoiBUCliAhUpe27gFmMVAqBSwAAuVvCE2HpOm8wLYYYcdJtYlnwb5YDkvgOXzYFu3NChQEIAtXLhQrEseDQrxEygIwArREdtGMilgAZbMcY3MW1mARWYoktkRC7By42oTCkkBC7BCUtO2VY4CFmDlSGITCkkBC7BCUtO2VY4CFmDlSGITCkmByAJs1KhRUq1atQpd06ZNZc2aNYWkSVHbevXVV9U74xe1IwV6eGQBpt+Pvc5LLrlEMrnzzjtPdt11V13c+hGjQGUCLNCrn3322TJ+/PiMbtiwYbLHHnsEattWCp8CkQdY+CSwTwiTAokB2JYtW6Rbt25KfpkwYUIKzWbMmCE1atRQ+ZQjc8OGDTJo0CDZf//9VR3kvTp16siVV14pP//8M0WUYxO/du3aQhsPPfSQW75+/foyZswY+fvvv+X111+XVq1aqXZq1aol99xzj+jn0AjyFO0/88wzcuONN0rNmjVVWerQ7n///UexrG7VqlWqb7ouz7/ttttk06ZNWesVOzMxAPvf//4nd911l9SrV08N8LJlyxRtV65cKbfeeqvst99+Kp1yv/zyi5x88skyevRo6dChgzz++OMCeFq3bi2TJk1SA/nnn3+q+vrPiBEjVPuXXXaZjBs3TgDSzTffLBdddJH06tVLunbtqtpo3LixDB06VCZPnqyrun7//v3Vs+gPbfz7779ywQUXyNixY90y6QKffPKJHHXUUTJt2jTp06ePaqNjx47CQujcc8+V33//PV21SKRFHmD8Svn1Z3JwB03JAw44QIGIVeW9994rmzdvlrvvvlsAGVwFkFH2ww8/lKVLlwplHnzwQWGQevbsKa+88oqcccYZMnfuXPn2228p6rrvv/9ecSpAdemllwpcsmrVqirt2WefVSCmjeeee0723ntvee211+Svv/5y6xOAU9Ff3QbPAdQAbMWKFRQp5wA674D/9ttvu6CaOHGiTJ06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",

});
