/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Basics.AnalogReadSerial - same program as official Arduino example 01.Basics/AnalogReadSerial.
 *  Reads analog input A0 and prints value to Serial Monitor.
 *  Wiring: Potentiometer 10k: outer legs to 5V and GND, middle leg to A0.
 *  Expected: Serial Monitor 9600 baud prints 0..1023 while turning potentiometer.
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Basics.AnalogReadSerial = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Basics.AnalogReadSerial",

    docString: "<b>AnalogReadSerial</b> - Arduino example (01.Basics/AnalogReadSerial)<br/>Reads analog input A0 and prints value to Serial Monitor.<ul><li><i>Wiring:</i> Potentiometer 10k: outer legs to 5V and GND, middle leg to A0.</li><li><i>Expected:</i> Serial Monitor 9600 baud prints 0..1023 while turning potentiometer.</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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
        shape = this.canvas.paper.path('M7,29L10,22L13,19L16,22L20,29L23,36L26,39L29,36L33,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#2E7BB5","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M37,29L52,29');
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
        shape = this.canvas.paper.text(0,0,'AnalogRd');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"AnalogRd","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "4513619a-65e4-e7f4-d6f9-c2811b5fb861",
    "x": 229.021484375,
    "y": 10,
    "width": 586.69140625,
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
        "id": "51a11975-36d3-0907-f744-44a4195fbbc6",
        "x": 259.33203125,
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
        "id": "3022cb9d-0eb8-6de3-4f07-3347f44324f8",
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
            "id": "3022cb9d-0eb8-6de3-4f07-3347f44324f8-in0",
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
            "name": "3022cb9d-0eb8-6de3-4f07-3347f44324f8-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "3022cb9d-0eb8-6de3-4f07-3347f44324f8-out0",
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
            "name": "3022cb9d-0eb8-6de3-4f07-3347f44324f8-out0",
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
    "id": "bd709d6e-2885-7575-c77a-d2acfe3d8bd1",
    "x": 740.712890625,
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
    "composite": "4513619a-65e4-e7f4-d6f9-c2811b5fb861",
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
    "id": "15f60574-ab40-e63d-c042-df15105a7523",
    "x": 575.025390625,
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
    "composite": "4513619a-65e4-e7f4-d6f9-c2811b5fb861",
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
    "id": "a07a82d8-a6cb-82c3-80d1-eabf6afa3ba9",
    "x": 605.712890625,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "4513619a-65e4-e7f4-d6f9-c2811b5fb861",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "8969d2e1-6753-77d0-aaf8-703e775a065d",
    "x": 457.025390625,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "4513619a-65e4-e7f4-d6f9-c2811b5fb861",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.ArduinoAnalogPin",
    "id": "e3512dd7-9094-d526-b79d-da6e6e9921da",
    "x": 273.021484375,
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
    "composite": "4513619a-65e4-e7f4-d6f9-c2811b5fb861",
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
    "id": "c408fae4-7ffe-d812-6cfd-3cde15c788fd",
    "x": 313.025390625,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Analog_analogRead",
    "composite": "4513619a-65e4-e7f4-d6f9-c2811b5fb861",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.begin",
    "id": "3c05ee1a-1833-5529-5055-5c23f1baa2bb",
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
    "id": "bc738936-4394-1d2a-26d1-a2860036b6c6",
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
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "3022cb9d-0eb8-6de3-4f07-3347f44324f8",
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
        "id": "3022cb9d-0eb8-6de3-4f07-3347f44324f8-in0",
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
        "name": "3022cb9d-0eb8-6de3-4f07-3347f44324f8-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "3022cb9d-0eb8-6de3-4f07-3347f44324f8-out0",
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
        "name": "3022cb9d-0eb8-6de3-4f07-3347f44324f8-out0",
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
    "id": "9d7d37bd-7101-61f1-df8f-1d9cde480f98",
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
        "y": 243.9999998
      },
      {
        "x": 457.025390625,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c408fae4-7ffe-d812-6cfd-3cde15c788fd",
      "port": "errorOut"
    },
    "target": {
      "node": "8969d2e1-6753-77d0-aaf8-703e775a065d",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f1b3eb82-e8d3-fb55-d410-e93c9b8fdf5c",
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
        "x": 592.547265625,
        "y": 219.9999998
      },
      {
        "x": 605.712890625,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "15f60574-ab40-e63d-c042-df15105a7523",
      "port": "out1"
    },
    "target": {
      "node": "a07a82d8-a6cb-82c3-80d1-eabf6afa3ba9",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "05791af4-d28f-20f7-51df-fbfb8d799e6f",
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
        "y": 218.6004333695055
      },
      {
        "x": 306.07273790151874,
        "y": 218.6004333695055
      },
      {
        "x": 306.07273790151874,
        "y": 219.9999998
      },
      {
        "x": 313.025390625,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e3512dd7-9094-d526-b79d-da6e6e9921da",
      "port": "out1"
    },
    "target": {
      "node": "c408fae4-7ffe-d812-6cfd-3cde15c788fd",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e6ddfa51-3b2d-665f-bfa2-6da22ef42907",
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
      "node": "bc738936-4394-1d2a-26d1-a2860036b6c6",
      "port": "out1"
    },
    "target": {
      "node": "3c05ee1a-1833-5529-5055-5c23f1baa2bb",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "05eecadc-9237-f881-0227-db419bb51046",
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
        "y": 219.9999998
      },
      {
        "x": 457.025390625,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c408fae4-7ffe-d812-6cfd-3cde15c788fd",
      "port": "value"
    },
    "target": {
      "node": "8969d2e1-6753-77d0-aaf8-703e775a065d",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ad428fd1-4e9a-8ffb-863e-a3c0a6fb227f",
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
        "x": 779.22041015625,
        "y": 292
      },
      {
        "x": 794.533193359375,
        "y": 292
      },
      {
        "x": 794.533193359375,
        "y": 284.5
      },
      {
        "x": 809.8459765625,
        "y": 284.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "bd709d6e-2885-7575-c77a-d2acfe3d8bd1",
      "port": "out1"
    },
    "target": {
      "node": "4513619a-65e4-e7f4-d6f9-c2811b5fb861",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1f623681-55e0-d25e-9c8f-600767fc13a7",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "3022cb9d-0eb8-6de3-4f07-3347f44324f8",
      "targetPortName": "3022cb9d-0eb8-6de3-4f07-3347f44324f8-in0"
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
        "y": 243.9999998
      },
      {
        "x": 201.521484375,
        "y": 243.9999998
      },
      {
        "x": 201.521484375,
        "y": 243
      },
      {
        "x": 214.021484375,
        "y": 243
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3c05ee1a-1833-5529-5055-5c23f1baa2bb",
      "port": "errorOut"
    },
    "target": {
      "node": "4513619a-65e4-e7f4-d6f9-c2811b5fb861",
      "port": "3022cb9d-0eb8-6de3-4f07-3347f44324f8-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "19701992-6163-2719-f3d7-d6d8bed13e24",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "3022cb9d-0eb8-6de3-4f07-3347f44324f8",
      "sourcePortName": "3022cb9d-0eb8-6de3-4f07-3347f44324f8-out0"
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
        "y": 243
      },
      {
        "x": 278.5234375,
        "y": 243
      },
      {
        "x": 278.5234375,
        "y": 243.9999998
      },
      {
        "x": 313.025390625,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "4513619a-65e4-e7f4-d6f9-c2811b5fb861",
      "port": "3022cb9d-0eb8-6de3-4f07-3347f44324f8-out0"
    },
    "target": {
      "node": "c408fae4-7ffe-d812-6cfd-3cde15c788fd",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "4758ebc9-c89b-6487-e19d-a59be4f7b75b",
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
        "y": 243.9999998
      },
      {
        "x": 605.712890625,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8969d2e1-6753-77d0-aaf8-703e775a065d",
      "port": "errorOut"
    },
    "target": {
      "node": "a07a82d8-a6cb-82c3-80d1-eabf6afa3ba9",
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
