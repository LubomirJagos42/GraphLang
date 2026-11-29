/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Basics.ReadAnalogVoltage - same program as official Arduino example 01.Basics/ReadAnalogVoltage.
 *  Reads analog input A0, converts it to voltage (value * 5.0 / 1023.0) and prints it.
 *  Wiring: Potentiometer 10k: outer legs to 5V and GND, middle leg to A0.
 *  Expected: Serial Monitor 9600 baud prints voltage 0.00..5.00 (for 3.3V boards result is scaled by 5V).
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Basics.ReadAnalogVoltage = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Basics.ReadAnalogVoltage",

    docString: "<b>ReadAnalogVoltage</b> - Arduino example (01.Basics/ReadAnalogVoltage)<br/>Reads analog input A0, converts it to voltage (value * 5.0 / 1023.0) and prints it.<ul><li><i>Wiring:</i> Potentiometer 10k: outer legs to 5V and GND, middle leg to A0.</li><li><i>Expected:</i> Serial Monitor 9600 baud prints voltage 0.00..5.00 (for 3.3V boards result is scaled by 5V).</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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
        shape = this.canvas.paper.text(0,0,'Voltage');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Voltage","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "ee5e3b11-91e5-d8ac-1d83-25cd4889e62d",
    "x": 229.021484375,
    "y": 30,
    "width": 761.033203125,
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
        "id": "dd35f312-7177-151d-b65c-db4441b3aaf5",
        "x": 346.5029296875,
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
        "id": "5a9c7760-55ad-12a7-f513-89b4ca0483d4",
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
            "id": "5a9c7760-55ad-12a7-f513-89b4ca0483d4-in0",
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
            "name": "5a9c7760-55ad-12a7-f513-89b4ca0483d4-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "5a9c7760-55ad-12a7-f513-89b4ca0483d4-out0",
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
            "name": "5a9c7760-55ad-12a7-f513-89b4ca0483d4-out0",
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
    "id": "d8b841f1-477c-7593-865a-0bb7c0aed03c",
    "x": 915.0546875,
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
    "composite": "ee5e3b11-91e5-d8ac-1d83-25cd4889e62d",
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
    "type": "HwArduino.Serial.println",
    "id": "5e87e395-bee7-5384-310f-640663231569",
    "x": 780.0546875,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "ee5e3b11-91e5-d8ac-1d83-25cd4889e62d",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Double.Multiply",
    "id": "10d16df1-4dd7-5df0-1b6b-9ba5d45f12f9",
    "x": 636.0546875,
    "y": 190,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Double_Multiply",
    "composite": "ee5e3b11-91e5-d8ac-1d83-25cd4889e62d",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "82b46b2a-0ec2-e043-d3e4-e86eab1c873d",
    "x": 431.025390625,
    "y": 163,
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
    "composite": "ee5e3b11-91e5-d8ac-1d83-25cd4889e62d",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1023.0",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "503ddbd6-f68f-28c5-cb76-2735e8f6fcfa",
    "x": 451.046875,
    "y": 133,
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
    "composite": "ee5e3b11-91e5-d8ac-1d83-25cd4889e62d",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "5.0",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Math.Double.Divide",
    "id": "7502b95c-6bfd-7511-bbaa-8eee8e638297",
    "x": 492.0546875,
    "y": 130,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Double_Divide",
    "composite": "ee5e3b11-91e5-d8ac-1d83-25cd4889e62d",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.ArduinoAnalogPin",
    "id": "b9352ba1-94d4-1dcb-b638-f75bbfaf69ff",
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
    "composite": "ee5e3b11-91e5-d8ac-1d83-25cd4889e62d",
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
    "id": "b3a5e019-accb-7dc4-fb57-0ea7589ffc3a",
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
    "composite": "ee5e3b11-91e5-d8ac-1d83-25cd4889e62d",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.begin",
    "id": "1ac100e3-f240-5261-75f6-eef3d19d2f40",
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
    "id": "5b8a43d9-4a86-c154-cdf0-fd833d01cf46",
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
    "id": "5a9c7760-55ad-12a7-f513-89b4ca0483d4",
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
        "id": "5a9c7760-55ad-12a7-f513-89b4ca0483d4-in0",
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
        "name": "5a9c7760-55ad-12a7-f513-89b4ca0483d4-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "5a9c7760-55ad-12a7-f513-89b4ca0483d4-out0",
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
        "name": "5a9c7760-55ad-12a7-f513-89b4ca0483d4-out0",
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
    "id": "521e3eef-f4ce-39c3-9e81-5137370c223b",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "5a9c7760-55ad-12a7-f513-89b4ca0483d4",
      "sourcePortName": "5a9c7760-55ad-12a7-f513-89b4ca0483d4-out0"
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
      "node": "ee5e3b11-91e5-d8ac-1d83-25cd4889e62d",
      "port": "5a9c7760-55ad-12a7-f513-89b4ca0483d4-out0"
    },
    "target": {
      "node": "b3a5e019-accb-7dc4-fb57-0ea7589ffc3a",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ec561a9d-a536-dba8-5857-a447f4e8a32e",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "5a9c7760-55ad-12a7-f513-89b4ca0483d4",
      "targetPortName": "5a9c7760-55ad-12a7-f513-89b4ca0483d4-in0"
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
      "node": "1ac100e3-f240-5261-75f6-eef3d19d2f40",
      "port": "errorOut"
    },
    "target": {
      "node": "ee5e3b11-91e5-d8ac-1d83-25cd4889e62d",
      "port": "5a9c7760-55ad-12a7-f513-89b4ca0483d4-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a97600a0-f834-1877-9679-9fc3e7959699",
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
        "x": 953.56220703125,
        "y": 312
      },
      {
        "x": 968.0032812499999,
        "y": 312
      },
      {
        "x": 968.0032812499999,
        "y": 304.5
      },
      {
        "x": 982.4443554687499,
        "y": 304.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d8b841f1-477c-7593-865a-0bb7c0aed03c",
      "port": "out1"
    },
    "target": {
      "node": "ee5e3b11-91e5-d8ac-1d83-25cd4889e62d",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "92f3d5b5-5e3f-f5a1-1a65-c3ab3322f9a0",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#AA2200",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 590.0546875,
        "y": 160
      },
      {
        "x": 614.0546875,
        "y": 160
      },
      {
        "x": 614.0546875,
        "y": 235
      },
      {
        "x": 638.0546875,
        "y": 235
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7502b95c-6bfd-7511-bbaa-8eee8e638297",
      "port": "out1"
    },
    "target": {
      "node": "10d16df1-4dd7-5df0-1b6b-9ba5d45f12f9",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b6773f20-fbf2-d721-d61c-bd3ca2023cd3",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#AA2200",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 480.40615234375,
        "y": 175
      },
      {
        "x": 494.0546875,
        "y": 175
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "82b46b2a-0ec2-e043-d3e4-e86eab1c873d",
      "port": "out1"
    },
    "target": {
      "node": "7502b95c-6bfd-7511-bbaa-8eee8e638297",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1855d05c-a151-d79c-e3de-e0e8ffaa5956",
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
      "node": "b9352ba1-94d4-1dcb-b638-f75bbfaf69ff",
      "port": "out1"
    },
    "target": {
      "node": "b3a5e019-accb-7dc4-fb57-0ea7589ffc3a",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b116eb54-5a28-3dcf-ee62-ca155b9b7d83",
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
      "node": "5b8a43d9-4a86-c154-cdf0-fd833d01cf46",
      "port": "out1"
    },
    "target": {
      "node": "1ac100e3-f240-5261-75f6-eef3d19d2f40",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "875bde12-8f4c-8db6-0977-f1704f0e661b",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#AA2200",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 479.405078125,
        "y": 145
      },
      {
        "x": 494.0546875,
        "y": 145
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "503ddbd6-f68f-28c5-cb76-2735e8f6fcfa",
      "port": "out1"
    },
    "target": {
      "node": "7502b95c-6bfd-7511-bbaa-8eee8e638297",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "64ac2d6e-9a2c-5bef-1e65-05152ae7ba64",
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
        "x": 525.5400390625,
        "y": 239.9999998
      },
      {
        "x": 525.5400390625,
        "y": 205
      },
      {
        "x": 638.0546875,
        "y": 205
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b3a5e019-accb-7dc4-fb57-0ea7589ffc3a",
      "port": "value"
    },
    "target": {
      "node": "10d16df1-4dd7-5df0-1b6b-9ba5d45f12f9",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "21efa746-4a0e-8ad3-69dc-77286145c55c",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#AA2200",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 734.0546875,
        "y": 220
      },
      {
        "x": 757.0546875,
        "y": 220
      },
      {
        "x": 757.0546875,
        "y": 239.9999998
      },
      {
        "x": 780.0546875,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "10d16df1-4dd7-5df0-1b6b-9ba5d45f12f9",
      "port": "out1"
    },
    "target": {
      "node": "5e87e395-bee7-5384-310f-640663231569",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "082ea1ae-bdb1-6e10-fb74-85a72ce62187",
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
        "x": 780.0546875,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b3a5e019-accb-7dc4-fb57-0ea7589ffc3a",
      "port": "errorOut"
    },
    "target": {
      "node": "5e87e395-bee7-5384-310f-640663231569",
      "port": "errorIn"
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
