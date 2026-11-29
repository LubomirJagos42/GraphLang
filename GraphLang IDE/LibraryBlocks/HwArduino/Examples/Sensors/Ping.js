/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Sensors.Ping - same program as official Arduino example 06.Sensors/Ping.
 *  Measures distance with ultrasonic sensor: 2 us LOW, 5 us HIGH trigger pulse on pin 7, then pulseIn on same pin, inches = duration / 148, cm = duration / 58.
 *  Wiring: Parallax PING))): 5V, GND, SIG to pin 7. HC-SR04 (separate pins): connect TRIG and ECHO together through 1k resistor to pin 7, or change pins in schematic.
 *  Expected: Serial Monitor 9600 baud prints distance like 3in, 8cm every 100 ms.
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Sensors.Ping = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Sensors.Ping",

    docString: "<b>Ping</b> - Arduino example (06.Sensors/Ping)<br/>Measures distance with ultrasonic sensor: 2 us LOW, 5 us HIGH trigger pulse on pin 7, then pulseIn on same pin, inches = duration / 148, cm = duration / 58.<ul><li><i>Wiring:</i> Parallax PING))): 5V, GND, SIG to pin 7. HC-SR04 (separate pins): connect TRIG and ECHO together through 1k resistor to pin 7, or change pins in schematic.</li><li><i>Expected:</i> Serial Monitor 9600 baud prints distance like 3in, 8cm every 100 ms.</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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
        shape = this.canvas.paper.path('M7,38L15,38L15,20L45,20L45,38L52,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M18,29L42,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M22,26L18,29L22,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M38,26L42,29L38,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Ping');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Ping","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "x": 229.021484375,
    "y": 50,
    "width": 2942.427734375,
    "height": 306.9999998,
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
        "id": "702389db-0e14-72b6-2804-3e4500a60b48",
        "x": 1437.2001953125,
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
        "id": "544fb9f6-aa1e-540c-f3db-b63f4d072572",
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
            "id": "544fb9f6-aa1e-540c-f3db-b63f4d072572-in0",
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
            "name": "544fb9f6-aa1e-540c-f3db-b63f4d072572-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "544fb9f6-aa1e-540c-f3db-b63f4d072572-out0",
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
            "name": "544fb9f6-aa1e-540c-f3db-b63f4d072572-out0",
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
        "locatorY": 73.45276877749366
      }
    ],
    "ports": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "31d086cd-4984-95fa-0d95-39b8ee183d0b",
    "x": 3096.44921875,
    "y": 321.9999998,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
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
    "id": "8979790d-1d08-6ace-cbf5-d9132c02cb33",
    "x": 2917.1015625,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#FFFFFF",
    "color": "#4286F4",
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
    "type": "HwArduino.Time.delay",
    "id": "48906246-539f-901e-ebcf-ea39fa05a733",
    "x": 2961.44921875,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "bc01ebe5-cf20-e2cd-75f1-35c6ad0dfded",
    "x": 2759.1015625,
    "y": 247.9999998,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "String",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "cm",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "dcf2dc00-4461-47b0-9208-7dcc9ec7e4f8",
    "x": 2799.1015625,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "6b2ee102-1074-6fcd-4f17-902ae27eb150",
    "x": 2641.1015625,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "19219ab6-7183-b898-c255-ba668538d985",
    "x": 2460.4140625,
    "y": 247.9999998,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "String",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "in, ",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "40a76b1a-9309-1fbb-df85-fc9925612c0f",
    "x": 2497.1015625,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "7b547cb4-b511-4b1b-2b4e-9c2157cc8265",
    "x": 2342.4140625,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "d55d6d1c-281f-6255-2150-b88bfb11a1a8",
    "x": 2180.740234375,
    "y": 204.0000002,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "58",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Math.Basic.Divide",
    "id": "8b8cd44a-af8d-d0b3-1876-dc0f32bf04ca",
    "x": 2218.4140625,
    "y": 170,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Divide",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "73fdda0e-2656-9210-6dd2-9f68a7efed41",
    "x": 2038.392578125,
    "y": 124.00000019999999,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "148",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Math.Basic.Divide",
    "id": "b2beff4a-12eb-c3a2-ab49-c4d26db2fafa",
    "x": 2082.740234375,
    "y": 90,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Divide",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.PinState",
    "id": "1887984e-1c05-771d-d431-4a34254dd939",
    "x": 1806.392578125,
    "y": 252,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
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
    "id": "316aa8ab-ee20-3ada-e594-68cff40ff004",
    "x": 1889.392578125,
    "y": 240,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "7",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Advanced.pulseIn",
    "id": "2ff61857-dd0e-edec-8db7-61b5ee2d57e5",
    "x": 1920.392578125,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Advanced_pulseIn",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.PinMode",
    "id": "361ba902-b9e0-bf1f-6620-c1cf49fe9c07",
    "x": 1555.052734375,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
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
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "782c3e4d-5848-2082-abe2-1eba47731c44",
    "x": 1651.392578125,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "7",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.pinMode",
    "id": "bd4dec2c-e88a-661f-383b-53f825175236",
    "x": 1682.392578125,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_pinMode",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.PinState",
    "id": "277c7a7a-63ba-6fcd-0024-3a328d16e8f5",
    "x": 1321.037109375,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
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
    "id": "db00e79c-3d07-7935-d530-d6741fd5d24e",
    "x": 1400.052734375,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "7",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.digitalWrite",
    "id": "9b0a240c-f3d2-0f21-2533-c408d646cb81",
    "x": 1431.052734375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_digitalWrite",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "286bbef1-71d3-2cff-8fe6-1b374b7c24f2",
    "x": 1166.037109375,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#FFFFFF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "5",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Time.delayMicroseconds",
    "id": "2437c1b5-bd1f-348f-1808-a63922f1e04a",
    "x": 1197.037109375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delayMicroseconds",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.PinState",
    "id": "8bf38e65-8837-6eb3-83bd-68d46f0f8241",
    "x": 934.037109375,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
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
    "id": "3b3887ab-0a12-ca7c-217a-262c88a83801",
    "x": 1017.037109375,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "7",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.digitalWrite",
    "id": "c95f14fe-910d-beea-60fc-3776f9d9d4ce",
    "x": 1048.037109375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_digitalWrite",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "b453ae25-9b34-2f76-4a80-5e3a473c8d6e",
    "x": 779.037109375,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#FFFFFF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "2",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Time.delayMicroseconds",
    "id": "4ef6b7c7-7ebb-4f97-96f8-08369e800e6e",
    "x": 810.037109375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delayMicroseconds",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.PinState",
    "id": "ff674499-25bb-2b14-04ce-cbd63988e817",
    "x": 551.021484375,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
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
    "id": "b8adb885-7b9b-4f9b-849d-22f54d099989",
    "x": 630.037109375,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "7",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.digitalWrite",
    "id": "dc54af19-0407-6b5f-4ffb-edfeb8e07d2f",
    "x": 661.037109375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_digitalWrite",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.PinMode",
    "id": "8b75a3ee-459b-742c-8f09-d21903a00f5a",
    "x": 273.021484375,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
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
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "03be4fb6-7611-bd35-3498-ec799e738c03",
    "x": 396.021484375,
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
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "7",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.pinMode",
    "id": "5a067c8d-3449-9410-2301-88378dea4ca1",
    "x": 427.021484375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_pinMode",
    "composite": "426d271d-1ebe-2caf-9fde-98c9fd912844",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.begin",
    "id": "c452ba8a-0885-563c-2eb4-b94224d8c443",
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
    "id": "17e80a27-d0e5-d83c-2a83-30a292e32b7e",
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
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "544fb9f6-aa1e-540c-f3db-b63f4d072572",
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
        "id": "544fb9f6-aa1e-540c-f3db-b63f4d072572-in0",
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
        "name": "544fb9f6-aa1e-540c-f3db-b63f4d072572-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "544fb9f6-aa1e-540c-f3db-b63f4d072572-out0",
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
        "name": "544fb9f6-aa1e-540c-f3db-b63f4d072572-out0",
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
    "id": "9607914a-5ff9-5832-6bc7-64fcd21f3b48",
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
        "x": 2741.1015625,
        "y": 283.9999998
      },
      {
        "x": 2799.1015625,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6b2ee102-1074-6fcd-4f17-902ae27eb150",
      "port": "errorOut"
    },
    "target": {
      "node": "dcf2dc00-4461-47b0-9208-7dcc9ec7e4f8",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d34acb37-810e-1040-fb1e-cfe80d67a18a",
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
        "x": 2442.4140625,
        "y": 283.9999998
      },
      {
        "x": 2497.1015625,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7b547cb4-b511-4b1b-2b4e-9c2157cc8265",
      "port": "errorOut"
    },
    "target": {
      "node": "40a76b1a-9309-1fbb-df85-fc9925612c0f",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "471b48ae-32b6-64f0-2ff8-d77859324fff",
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
        "x": 1782.392578125,
        "y": 283.9999998
      },
      {
        "x": 1851.392578125,
        "y": 283.9999998
      },
      {
        "x": 1851.392578125,
        "y": 288
      },
      {
        "x": 1920.392578125,
        "y": 288
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "bd4dec2c-e88a-661f-383b-53f825175236",
      "port": "errorOut"
    },
    "target": {
      "node": "2ff61857-dd0e-edec-8db7-61b5ee2d57e5",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8531cb37-c95b-49cb-27a7-72ee1578b26f",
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
        "x": 1297.037109375,
        "y": 283.9999998
      },
      {
        "x": 1431.052734375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "2437c1b5-bd1f-348f-1808-a63922f1e04a",
      "port": "errorOut"
    },
    "target": {
      "node": "9b0a240c-f3d2-0f21-2533-c408d646cb81",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "db1000c4-81fe-7f48-8c86-86db0cf423a1",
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
        "x": 910.037109375,
        "y": 283.9999998
      },
      {
        "x": 1048.037109375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "4ef6b7c7-7ebb-4f97-96f8-08369e800e6e",
      "port": "errorOut"
    },
    "target": {
      "node": "c95f14fe-910d-beea-60fc-3776f9d9d4ce",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "78e11719-bd3c-6552-c9ca-13e84b263528",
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
        "x": 527.021484375,
        "y": 283.9999998
      },
      {
        "x": 661.037109375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5a067c8d-3449-9410-2301-88378dea4ca1",
      "port": "errorOut"
    },
    "target": {
      "node": "dc54af19-0407-6b5f-4ffb-edfeb8e07d2f",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "91c61864-a30a-0097-9d10-5414930ce736",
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
        "x": 2948.9666015625,
        "y": 259.9999998
      },
      {
        "x": 2961.44921875,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8979790d-1d08-6ace-cbf5-d9132c02cb33",
      "port": "out1"
    },
    "target": {
      "node": "48906246-539f-901e-ebcf-ea39fa05a733",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ab86bd9d-794d-3c1c-b796-7b15325a0d55",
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
        "x": 2298.4140625,
        "y": 200
      },
      {
        "x": 2469.7578125,
        "y": 200
      },
      {
        "x": 2469.7578125,
        "y": 259.9999998
      },
      {
        "x": 2641.1015625,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8b8cd44a-af8d-d0b3-1876-dc0f32bf04ca",
      "port": "out1"
    },
    "target": {
      "node": "6b2ee102-1074-6fcd-4f17-902ae27eb150",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1d7cbff4-da3c-00a7-cab6-61c9942da394",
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
        "x": 2162.740234375,
        "y": 120
      },
      {
        "x": 2252.5771484375,
        "y": 120
      },
      {
        "x": 2252.5771484375,
        "y": 259.9999998
      },
      {
        "x": 2342.4140625,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b2beff4a-12eb-c3a2-ab49-c4d26db2fafa",
      "port": "out1"
    },
    "target": {
      "node": "7b547cb4-b511-4b1b-2b4e-9c2157cc8265",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e275f6d2-9b38-c1ab-53a2-5ea18bf1f3da",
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
        "x": 2205.59775390625,
        "y": 216.0000002
      },
      {
        "x": 2218.4140625,
        "y": 216.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d55d6d1c-281f-6255-2150-b88bfb11a1a8",
      "port": "out1"
    },
    "target": {
      "node": "8b8cd44a-af8d-d0b3-1876-dc0f32bf04ca",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8a7053c3-8058-f3b9-a480-c5f241f543f3",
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
        "x": 2070.2576171875,
        "y": 136.0000002
      },
      {
        "x": 2082.740234375,
        "y": 136.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "73fdda0e-2656-9210-6dd2-9f68a7efed41",
      "port": "out1"
    },
    "target": {
      "node": "b2beff4a-12eb-c3a2-ab49-c4d26db2fafa",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "09fa47bb-e51c-ca84-0319-c4761cded9eb",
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
        "x": 1907.242578125,
        "y": 252
      },
      {
        "x": 1920.392578125,
        "y": 252
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "316aa8ab-ee20-3ada-e594-68cff40ff004",
      "port": "out1"
    },
    "target": {
      "node": "2ff61857-dd0e-edec-8db7-61b5ee2d57e5",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "4285b248-2dd8-ceee-5018-4d9e012c0893",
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
        "x": 1669.242578125,
        "y": 259.9999998
      },
      {
        "x": 1682.392578125,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "782c3e4d-5848-2082-abe2-1eba47731c44",
      "port": "out1"
    },
    "target": {
      "node": "bd4dec2c-e88a-661f-383b-53f825175236",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "842b320c-e51b-1ef5-90ea-df7376ab1add",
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
        "x": 1417.902734375,
        "y": 259.9999998
      },
      {
        "x": 1431.052734375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "db00e79c-3d07-7935-d530-d6741fd5d24e",
      "port": "out1"
    },
    "target": {
      "node": "9b0a240c-f3d2-0f21-2533-c408d646cb81",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "876fec67-4052-2faa-1a01-9d98ea23248c",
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
        "x": 974.1827714184286,
        "y": 270.6004333695055
      },
      {
        "x": 1011.1099403967144,
        "y": 270.6004333695055
      },
      {
        "x": 1011.1099403967144,
        "y": 271.9999998
      },
      {
        "x": 1048.037109375,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8bf38e65-8837-6eb3-83bd-68d46f0f8241",
      "port": "out1"
    },
    "target": {
      "node": "c95f14fe-910d-beea-60fc-3776f9d9d4ce",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f3989b67-ae02-849e-19e8-285a6a12b1d7",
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
        "x": 796.887109375,
        "y": 259.9999998
      },
      {
        "x": 810.037109375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b453ae25-9b34-2f76-4a80-5e3a473c8d6e",
      "port": "out1"
    },
    "target": {
      "node": "4ef6b7c7-7ebb-4f97-96f8-08369e800e6e",
      "port": "us"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5c2939aa-6f5f-7b05-8cf8-7ea882bc1ff0",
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
        "x": 647.887109375,
        "y": 259.9999998
      },
      {
        "x": 661.037109375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b8adb885-7b9b-4f9b-849d-22f54d099989",
      "port": "out1"
    },
    "target": {
      "node": "dc54af19-0407-6b5f-4ffb-edfeb8e07d2f",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "774a5c4d-aa2e-5f3a-fabd-4115451f9756",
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
        "x": 413.871484375,
        "y": 259.9999998
      },
      {
        "x": 427.021484375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "03be4fb6-7611-bd35-3498-ec799e738c03",
      "port": "out1"
    },
    "target": {
      "node": "5a067c8d-3449-9410-2301-88378dea4ca1",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ee65029a-f9ce-4ac6-78e7-81539e4470c0",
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
      "node": "17e80a27-d0e5-d83c-2a83-30a292e32b7e",
      "port": "out1"
    },
    "target": {
      "node": "c452ba8a-0885-563c-2eb4-b94224d8c443",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8702ec99-8e7c-62ff-eece-f73f27482785",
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
        "x": 333.239977440143,
        "y": 270.6004333695055
      },
      {
        "x": 380.1307309075715,
        "y": 270.6004333695055
      },
      {
        "x": 380.1307309075715,
        "y": 271.9999998
      },
      {
        "x": 427.021484375,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8b75a3ee-459b-742c-8f09-d21903a00f5a",
      "port": "out1"
    },
    "target": {
      "node": "5a067c8d-3449-9410-2301-88378dea4ca1",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "793a2bbe-89dd-8396-f72b-0b63554dfcf4",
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
        "x": 589.167704265875,
        "y": 270.6004333695055
      },
      {
        "x": 625.1024068204375,
        "y": 270.6004333695055
      },
      {
        "x": 625.1024068204375,
        "y": 271.9999998
      },
      {
        "x": 661.037109375,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "ff674499-25bb-2b14-04ce-cbd63988e817",
      "port": "out1"
    },
    "target": {
      "node": "dc54af19-0407-6b5f-4ffb-edfeb8e07d2f",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9087ef78-a667-470a-fa43-e654b5319950",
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
        "x": 1034.887109375,
        "y": 259.9999998
      },
      {
        "x": 1048.037109375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3b3887ab-0a12-ca7c-217a-262c88a83801",
      "port": "out1"
    },
    "target": {
      "node": "c95f14fe-910d-beea-60fc-3776f9d9d4ce",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "aa61947b-735d-76d6-22df-599b7ab5a029",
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
        "x": 1183.887109375,
        "y": 259.9999998
      },
      {
        "x": 1197.037109375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "286bbef1-71d3-2cff-8fe6-1b374b7c24f2",
      "port": "out1"
    },
    "target": {
      "node": "2437c1b5-bd1f-348f-1808-a63922f1e04a",
      "port": "us"
    }
  },
  {
    "type": "HoverConnection",
    "id": "fc1b75e4-f98b-0de7-8e9b-10570011670d",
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
        "x": 1359.183329265875,
        "y": 270.6004333695055
      },
      {
        "x": 1395.1180318204374,
        "y": 270.6004333695055
      },
      {
        "x": 1395.1180318204374,
        "y": 271.9999998
      },
      {
        "x": 1431.052734375,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "277c7a7a-63ba-6fcd-0024-3a328d16e8f5",
      "port": "out1"
    },
    "target": {
      "node": "9b0a240c-f3d2-0f21-2533-c408d646cb81",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6a4650be-0793-e489-a288-bdd3d539e1fe",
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
        "x": 1601.8926071546741,
        "y": 270.6004333695055
      },
      {
        "x": 1642.142592639837,
        "y": 270.6004333695055
      },
      {
        "x": 1642.142592639837,
        "y": 271.9999998
      },
      {
        "x": 1682.392578125,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "361ba902-b9e0-bf1f-6620-c1cf49fe9c07",
      "port": "out1"
    },
    "target": {
      "node": "bd4dec2c-e88a-661f-383b-53f825175236",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "685b126e-3883-6af6-1674-0d17b673d204",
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
        "x": 1846.5382401684287,
        "y": 262.60043356950547
      },
      {
        "x": 1883.4654091467144,
        "y": 262.60043356950547
      },
      {
        "x": 1883.4654091467144,
        "y": 264
      },
      {
        "x": 1920.392578125,
        "y": 264
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "1887984e-1c05-771d-d431-4a34254dd939",
      "port": "out1"
    },
    "target": {
      "node": "2ff61857-dd0e-edec-8db7-61b5ee2d57e5",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7c1dc628-e71e-a8d0-c611-2bed360a9884",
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
        "x": 2020.392578125,
        "y": 252
      },
      {
        "x": 2051.56640625,
        "y": 252
      },
      {
        "x": 2051.56640625,
        "y": 103.9999998
      },
      {
        "x": 2082.740234375,
        "y": 103.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "2ff61857-dd0e-edec-8db7-61b5ee2d57e5",
      "port": "duration"
    },
    "target": {
      "node": "b2beff4a-12eb-c3a2-ab49-c4d26db2fafa",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0b1bce55-aee2-9808-1bbd-e2de00a20193",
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
        "x": 2020.392578125,
        "y": 252
      },
      {
        "x": 2119.4033203125,
        "y": 252
      },
      {
        "x": 2119.4033203125,
        "y": 183.9999998
      },
      {
        "x": 2218.4140625,
        "y": 183.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "2ff61857-dd0e-edec-8db7-61b5ee2d57e5",
      "port": "duration"
    },
    "target": {
      "node": "8b8cd44a-af8d-d0b3-1876-dc0f32bf04ca",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "cf9f6618-9d24-bcc9-0137-a9374ae06842",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 2484.2359375,
        "y": 259.9999998
      },
      {
        "x": 2497.1015625,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "19219ab6-7183-b898-c255-ba668538d985",
      "port": "out1"
    },
    "target": {
      "node": "40a76b1a-9309-1fbb-df85-fc9925612c0f",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "06d2fddf-6595-3075-10de-c35f0341e18b",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 2786.4015625,
        "y": 259.9999998
      },
      {
        "x": 2799.1015625,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "bc01ebe5-cf20-e2cd-75f1-35c6ad0dfded",
      "port": "out1"
    },
    "target": {
      "node": "dcf2dc00-4461-47b0-9208-7dcc9ec7e4f8",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7d080de6-afc6-fc1a-6dbc-367fca060228",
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
        "x": 3134.95673828125,
        "y": 333.9999998
      },
      {
        "x": 3138.49083984375,
        "y": 333.9999998
      },
      {
        "x": 3138.49083984375,
        "y": 326.29999982000004
      },
      {
        "x": 3142.02494140625,
        "y": 326.29999982000004
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "31d086cd-4984-95fa-0d95-39b8ee183d0b",
      "port": "out1"
    },
    "target": {
      "node": "426d271d-1ebe-2caf-9fde-98c9fd912844",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "222a2873-12c1-ffe3-0075-900d0f04cca1",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "544fb9f6-aa1e-540c-f3db-b63f4d072572",
      "targetPortName": "544fb9f6-aa1e-540c-f3db-b63f4d072572-in0"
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
        "y": 283.9999998
      },
      {
        "x": 201.521484375,
        "y": 283.9999998
      },
      {
        "x": 201.521484375,
        "y": 283
      },
      {
        "x": 214.021484375,
        "y": 283
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c452ba8a-0885-563c-2eb4-b94224d8c443",
      "port": "errorOut"
    },
    "target": {
      "node": "426d271d-1ebe-2caf-9fde-98c9fd912844",
      "port": "544fb9f6-aa1e-540c-f3db-b63f4d072572-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3130fadc-4780-3af8-4fd7-f834f4756cff",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "544fb9f6-aa1e-540c-f3db-b63f4d072572",
      "sourcePortName": "544fb9f6-aa1e-540c-f3db-b63f4d072572-out0"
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
        "y": 283
      },
      {
        "x": 335.521484375,
        "y": 283
      },
      {
        "x": 335.521484375,
        "y": 283.9999998
      },
      {
        "x": 427.021484375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "426d271d-1ebe-2caf-9fde-98c9fd912844",
      "port": "544fb9f6-aa1e-540c-f3db-b63f4d072572-out0"
    },
    "target": {
      "node": "5a067c8d-3449-9410-2301-88378dea4ca1",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "249d57a3-d83d-b0bd-a9f3-c23a0615c14e",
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
        "x": 761.037109375,
        "y": 283.9999998
      },
      {
        "x": 810.037109375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "dc54af19-0407-6b5f-4ffb-edfeb8e07d2f",
      "port": "errorOut"
    },
    "target": {
      "node": "4ef6b7c7-7ebb-4f97-96f8-08369e800e6e",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "77757902-2e56-fa3f-193b-37f6ff4fe9a7",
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
        "x": 1148.037109375,
        "y": 283.9999998
      },
      {
        "x": 1197.037109375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c95f14fe-910d-beea-60fc-3776f9d9d4ce",
      "port": "errorOut"
    },
    "target": {
      "node": "2437c1b5-bd1f-348f-1808-a63922f1e04a",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9c8db675-3e46-8480-4925-4cef88dbaf8f",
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
        "x": 1531.052734375,
        "y": 283.9999998
      },
      {
        "x": 1682.392578125,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "9b0a240c-f3d2-0f21-2533-c408d646cb81",
      "port": "errorOut"
    },
    "target": {
      "node": "bd4dec2c-e88a-661f-383b-53f825175236",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "01a536d4-90f1-0e2d-2d43-b5a0abe25830",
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
        "x": 2020.392578125,
        "y": 288
      },
      {
        "x": 2181.4033203125,
        "y": 288
      },
      {
        "x": 2181.4033203125,
        "y": 283.9999998
      },
      {
        "x": 2342.4140625,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "2ff61857-dd0e-edec-8db7-61b5ee2d57e5",
      "port": "errorOut"
    },
    "target": {
      "node": "7b547cb4-b511-4b1b-2b4e-9c2157cc8265",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "371eeab2-1fc0-c479-1fbc-f040e535bfe8",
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
        "x": 2597.1015625,
        "y": 283.9999998
      },
      {
        "x": 2641.1015625,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "40a76b1a-9309-1fbb-df85-fc9925612c0f",
      "port": "errorOut"
    },
    "target": {
      "node": "6b2ee102-1074-6fcd-4f17-902ae27eb150",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "11fdc434-ad51-f812-abb2-cc08844b18c8",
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
        "x": 2899.1015625,
        "y": 283.9999998
      },
      {
        "x": 2961.44921875,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "dcf2dc00-4461-47b0-9208-7dcc9ec7e4f8",
      "port": "errorOut"
    },
    "target": {
      "node": "48906246-539f-901e-ebcf-ea39fa05a733",
      "port": "error_in"
    }
  }
],

    setPersistentAttributes: function(memento){
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);
    },

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAP1klEQVR4AeydeYwUxRfH3yyIqxJYBDmi4HIEVBTCJd4GBTWCIoioeIECBjVGRIKC+oc3ooKItyKItxKUgAeexCMgKoIRDQIiINGAEVBBkOPHpzLVv9md2WF2p3u6u+YRaqq7jlevvu87VfVqeqtL9ug/RSBABEpE/ykCASKgBAsQXBUtogRTFgSKgBIsUHhVuBJMORAoAkqwQOENUHhMROdFsE6dOokG9zHIh8t5ESyfhrVucSDgC8EWL14sGtzDwI+vgC8E80MRleEmAkowN+0amV4pwSJjCjcVUYKl2VUT/ERACeYnmiorDQElWBokmuAnAkowP9FUWWkIKMHSINEEPxGILMEefPBBOeCAA/YZ2rZtK7/99pufmIQqa+7cuabPxKEq4lPjkSWY7R+/dV555ZVSVRg4cKCUlpba4hpHDIFCEqxGXT///PPl0UcfrTLcddddUlZWViPZWil4BCJPsOAh0BaCRMAZgv33339yySWXmPXL008/XQGzN998Uw466CCTTzkyt2zZIuPGjZNWrVqZOqz3GjVqJNdcc438/vvvFDGBH/EbNmwoyHj88ce98s2aNZOHH35Ytm/fLu+995507NjRyDn44IPlnnvuEdsOQlhPIf+1116T0aNHS7169UxZ6iB3z549FMsafv31V6ObrUv7t956q/zzzz9Z64Wd6QzB9ttvP7njjjukadOmxsArV6402P7yyy8yduxYOfzww0065TZs2CBnnHGGTJo0Sc466yx5/vnnBfJ06dJFnnvuOWPIbdu2mfr24/777zfyhw8fLlOmTBGIdPPNN8tll10mQ4YMkQsvvNDIaNmypdx5550ybdo0W9WLb7jhBtMW+iBj586dcvHFF8vkyZO9MpkuvvnmG+nevbu88MILMmzYMCPj7LPPFhyhCy64QDZv3pypWiTSIk8wvqV8+6sKjA4WydatWxsS4VU+8MADsnXrVrn77rsFkjGqQDLKLly4UFasWCGUeeyxxwQjDR48WObMmSPnnHOOfPrpp/LTTz9R1Atr1qwxIxWkuuqqq4RRsnbt2ibt9ddfNyRGxhtvvCFNmjSRt99+W/7991+vPheMVOhrZdAOpIZgq1evpkhagOj0gfjDDz/0SPXss8/KjBkz5JNPPpFHHnkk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",

});
