/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Random.RandomNumbers - same program as official Arduino example random() reference.
 *  Seeds random generator from unconnected analog pin A0 and prints random(0, 300) and random(10, 20).
 *  Wiring: Leave A0 unconnected (noise gives different seed after every reset).
 *  Expected: Serial Monitor 9600 baud prints random numbers 0..299 and 10..19 every 50 ms.
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Random.RandomNumbers = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Random.RandomNumbers",

    docString: "<b>RandomNumbers</b> - Arduino example (random() reference)<br/>Seeds random generator from unconnected analog pin A0 and prints random(0, 300) and random(10, 20).<ul><li><i>Wiring:</i> Leave A0 unconnected (noise gives different seed after every reset).</li><li><i>Expected:</i> Serial Monitor 9600 baud prints random numbers 0..299 and 10..19 every 50 ms.</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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
        shape = this.canvas.paper.path('M16,17L40,17L40,41L16,41Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":22,"cy":23.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":34,"cy":23.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":28,"cy":29.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":22,"cy":35.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":34,"cy":35.0,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Random');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Random","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "9ea3ee31-ceae-269a-dca4-a13942678653",
    "x": 537.025390625,
    "y": 50,
    "width": 973.716796875,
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
        "id": "a6a78535-8c7c-e767-572e-ba3b54c704f4",
        "x": 452.8447265625,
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
        "id": "9cd60e82-4132-fe18-ce1a-04b7d7360b82",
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
            "id": "9cd60e82-4132-fe18-ce1a-04b7d7360b82-in0",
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
            "name": "9cd60e82-4132-fe18-ce1a-04b7d7360b82-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "9cd60e82-4132-fe18-ce1a-04b7d7360b82-out0",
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
            "name": "9cd60e82-4132-fe18-ce1a-04b7d7360b82-out0",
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
    "id": "c9f6f38a-372a-0639-499d-f5b917856090",
    "x": 1435.7421875,
    "y": 320,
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
    "composite": "9ea3ee31-ceae-269a-dca4-a13942678653",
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
    "id": "8f80a27c-3569-7153-2c42-b00c30c6e515",
    "x": 1263.068359375,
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
    "composite": "9ea3ee31-ceae-269a-dca4-a13942678653",
    "bgColor": "#FFFFFF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "50",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "fd2b8cab-74ae-ca81-9401-fc992484831c",
    "x": 1300.7421875,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "9ea3ee31-ceae-269a-dca4-a13942678653",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "1012de2c-972b-d658-0990-37333d9e56a1",
    "x": 1145.068359375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "9ea3ee31-ceae-269a-dca4-a13942678653",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "5687fcbd-980a-749d-4f5e-a3695260ef09",
    "x": 925.720703125,
    "y": 169.9999998,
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
    "composite": "9ea3ee31-ceae-269a-dca4-a13942678653",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "20",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "8b96db84-833b-0761-25ac-f963d75754db",
    "x": 963.39453125,
    "y": 157.9999998,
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
    "composite": "9ea3ee31-ceae-269a-dca4-a13942678653",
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
    "type": "HwArduino.Random.random",
    "id": "843fd17a-45a5-8968-0bdf-ce1a4d24c372",
    "x": 1001.068359375,
    "y": 150,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Random_random",
    "composite": "9ea3ee31-ceae-269a-dca4-a13942678653",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "b5f65143-9c1a-45bd-341e-cbe27b042c88",
    "x": 807.720703125,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "9ea3ee31-ceae-269a-dca4-a13942678653",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "d0f5e669-0d64-9999-2d40-865e70bbcb45",
    "x": 575.025390625,
    "y": 169.9999998,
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
    "composite": "9ea3ee31-ceae-269a-dca4-a13942678653",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "300",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "48f9dc48-92fc-819f-6720-3d8aff99baa9",
    "x": 632.720703125,
    "y": 157.9999998,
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
    "composite": "9ea3ee31-ceae-269a-dca4-a13942678653",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "0",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Random.random",
    "id": "5364037a-18ef-0d2f-c539-927a51c409e5",
    "x": 663.720703125,
    "y": 150,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Random_random",
    "composite": "9ea3ee31-ceae-269a-dca4-a13942678653",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.begin",
    "id": "f2e728f3-17d5-adab-c431-b4de41ab72dc",
    "x": 89.021484375,
    "y": 240,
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
    "id": "fc729c71-a6d8-b0bd-eb85-20158a92df96",
    "x": 38,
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
    "text": "9600",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Analog.analogRead",
    "id": "dbab768d-6254-4de5-317d-c9482827206f",
    "x": 253.025390625,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Analog_analogRead",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.ArduinoAnalogPin",
    "id": "9757a830-c8d3-c7fd-331d-869cc716c1ab",
    "x": 213.021484375,
    "y": 247.9999998,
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
    "type": "HwArduino.Random.randomSeed",
    "id": "316ff327-02bd-c4eb-66a2-c7b1082213a5",
    "x": 397.025390625,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Random_randomSeed",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "9cd60e82-4132-fe18-ce1a-04b7d7360b82",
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
        "id": "9cd60e82-4132-fe18-ce1a-04b7d7360b82-in0",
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
        "name": "9cd60e82-4132-fe18-ce1a-04b7d7360b82-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "9cd60e82-4132-fe18-ce1a-04b7d7360b82-out0",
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
        "name": "9cd60e82-4132-fe18-ce1a-04b7d7360b82-out0",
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
    "id": "44d21ce0-96e7-246b-5d24-2cda8b182bdc",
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
        "x": 907.720703125,
        "y": 283.9999998
      },
      {
        "x": 1145.068359375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b5f65143-9c1a-45bd-341e-cbe27b042c88",
      "port": "errorOut"
    },
    "target": {
      "node": "1012de2c-972b-d658-0990-37333d9e56a1",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "4bdec600-36bf-627a-ba79-5a8aa29b7820",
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
        "y": 283.9999998
      },
      {
        "x": 253.025390625,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f2e728f3-17d5-adab-c431-b4de41ab72dc",
      "port": "errorOut"
    },
    "target": {
      "node": "dbab768d-6254-4de5-317d-c9482827206f",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d723c113-5fa5-97fe-7906-73cc39cb0905",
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
        "x": 1287.92587890625,
        "y": 259.9999998
      },
      {
        "x": 1300.7421875,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8f80a27c-3569-7153-2c42-b00c30c6e515",
      "port": "out1"
    },
    "target": {
      "node": "fd2b8cab-74ae-ca81-9401-fc992484831c",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "42569510-32dc-f724-f67c-80bc8492f2d5",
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
        "x": 950.57822265625,
        "y": 181.9999998
      },
      {
        "x": 1001.068359375,
        "y": 181.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5687fcbd-980a-749d-4f5e-a3695260ef09",
      "port": "out1"
    },
    "target": {
      "node": "843fd17a-45a5-8968-0bdf-ce1a4d24c372",
      "port": "max"
    }
  },
  {
    "type": "HoverConnection",
    "id": "fc95173b-6aa7-546f-2aa3-17beef8d59b3",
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
        "x": 763.720703125,
        "y": 169.9999998
      },
      {
        "x": 785.720703125,
        "y": 169.9999998
      },
      {
        "x": 785.720703125,
        "y": 259.9999998
      },
      {
        "x": 807.720703125,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5364037a-18ef-0d2f-c539-927a51c409e5",
      "port": "result"
    },
    "target": {
      "node": "b5f65143-9c1a-45bd-341e-cbe27b042c88",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "bdddf517-7e3b-0b2d-904a-b39695f3ddb9",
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
        "x": 650.570703125,
        "y": 169.9999998
      },
      {
        "x": 663.720703125,
        "y": 169.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "48f9dc48-92fc-819f-6720-3d8aff99baa9",
      "port": "out1"
    },
    "target": {
      "node": "5364037a-18ef-0d2f-c539-927a51c409e5",
      "port": "min"
    }
  },
  {
    "type": "HoverConnection",
    "id": "28445ef7-7ca2-7d97-58be-089cadf343b5",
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
        "x": 239.12008517803756,
        "y": 258.6004333695055
      },
      {
        "x": 246.0727379015188,
        "y": 258.6004333695055
      },
      {
        "x": 246.0727379015188,
        "y": 259.9999998
      },
      {
        "x": 253.025390625,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "9757a830-c8d3-c7fd-331d-869cc716c1ab",
      "port": "out1"
    },
    "target": {
      "node": "dbab768d-6254-4de5-317d-c9482827206f",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "414183ca-db08-8ccb-5a2d-392fcf8fd416",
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
        "y": 259.9999998
      },
      {
        "x": 89.021484375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fc729c71-a6d8-b0bd-eb85-20158a92df96",
      "port": "out1"
    },
    "target": {
      "node": "f2e728f3-17d5-adab-c431-b4de41ab72dc",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "edec26d9-9b95-ee7d-7867-27b2b586fcf6",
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
        "x": 353.025390625,
        "y": 259.9999998
      },
      {
        "x": 397.025390625,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "dbab768d-6254-4de5-317d-c9482827206f",
      "port": "value"
    },
    "target": {
      "node": "316ff327-02bd-c4eb-66a2-c7b1082213a5",
      "port": "seed"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0e718516-4c73-c132-00d7-22bc2cc87d95",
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
        "x": 606.8904296875,
        "y": 181.9999998
      },
      {
        "x": 663.720703125,
        "y": 181.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d0f5e669-0d64-9999-2d40-865e70bbcb45",
      "port": "out1"
    },
    "target": {
      "node": "5364037a-18ef-0d2f-c539-927a51c409e5",
      "port": "max"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6df36c68-bdcc-1284-38a8-72b3064e4321",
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
        "x": 988.25205078125,
        "y": 169.9999998
      },
      {
        "x": 1001.068359375,
        "y": 169.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8b96db84-833b-0761-25ac-f963d75754db",
      "port": "out1"
    },
    "target": {
      "node": "843fd17a-45a5-8968-0bdf-ce1a4d24c372",
      "port": "min"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a9740c3a-c7af-5ff4-c06a-f7c29876ce9b",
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
        "x": 1101.068359375,
        "y": 169.9999998
      },
      {
        "x": 1123.068359375,
        "y": 169.9999998
      },
      {
        "x": 1123.068359375,
        "y": 259.9999998
      },
      {
        "x": 1145.068359375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "843fd17a-45a5-8968-0bdf-ce1a4d24c372",
      "port": "result"
    },
    "target": {
      "node": "1012de2c-972b-d658-0990-37333d9e56a1",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1beaba8a-3eb0-4c9f-6464-17f2c42b7911",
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
        "x": 1474.24970703125,
        "y": 332
      },
      {
        "x": 1487.62736328125,
        "y": 332
      },
      {
        "x": 1487.62736328125,
        "y": 324.5
      },
      {
        "x": 1501.0050195312501,
        "y": 324.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c9f6f38a-372a-0639-499d-f5b917856090",
      "port": "out1"
    },
    "target": {
      "node": "9ea3ee31-ceae-269a-dca4-a13942678653",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "40f61687-a61f-3169-4ce5-b69b7c3f7b2e",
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
        "x": 353.025390625,
        "y": 283.9999998
      },
      {
        "x": 397.025390625,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "dbab768d-6254-4de5-317d-c9482827206f",
      "port": "errorOut"
    },
    "target": {
      "node": "316ff327-02bd-c4eb-66a2-c7b1082213a5",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "76534c5d-348d-1bce-0dca-43ff1560ac62",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "9cd60e82-4132-fe18-ce1a-04b7d7360b82",
      "targetPortName": "9cd60e82-4132-fe18-ce1a-04b7d7360b82-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 497.025390625,
        "y": 283.9999998
      },
      {
        "x": 509.525390625,
        "y": 283.9999998
      },
      {
        "x": 509.525390625,
        "y": 283
      },
      {
        "x": 522.025390625,
        "y": 283
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "316ff327-02bd-c4eb-66a2-c7b1082213a5",
      "port": "errorOut"
    },
    "target": {
      "node": "9ea3ee31-ceae-269a-dca4-a13942678653",
      "port": "9cd60e82-4132-fe18-ce1a-04b7d7360b82-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7bba0580-3da5-75b2-ba11-85d95065259c",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "9cd60e82-4132-fe18-ce1a-04b7d7360b82",
      "sourcePortName": "9cd60e82-4132-fe18-ce1a-04b7d7360b82-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 552.025390625,
        "y": 283
      },
      {
        "x": 679.873046875,
        "y": 283
      },
      {
        "x": 679.873046875,
        "y": 283.9999998
      },
      {
        "x": 807.720703125,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "9ea3ee31-ceae-269a-dca4-a13942678653",
      "port": "9cd60e82-4132-fe18-ce1a-04b7d7360b82-out0"
    },
    "target": {
      "node": "b5f65143-9c1a-45bd-341e-cbe27b042c88",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6172085e-5940-45f5-a412-2726cb27b427",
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
        "x": 1245.068359375,
        "y": 283.9999998
      },
      {
        "x": 1300.7421875,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "1012de2c-972b-d658-0990-37333d9e56a1",
      "port": "errorOut"
    },
    "target": {
      "node": "fd2b8cab-74ae-ca81-9401-fc992484831c",
      "port": "error_in"
    }
  }
],

    setPersistentAttributes: function(memento){
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);
    },

    symbolPicture: "data:image/png;base64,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",

});
