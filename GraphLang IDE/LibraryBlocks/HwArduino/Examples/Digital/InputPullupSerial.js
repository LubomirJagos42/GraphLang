/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Digital.InputPullupSerial - same program as official Arduino example 02.Digital/InputPullupSerial.
 *  Reads pin 2 with internal pull-up, prints state and turns LED on pin 13 on when button is pressed (inverted logic).
 *  Wiring: Push button between pin 2 and GND, no resistor needed.
 *  Expected: Serial Monitor 9600 baud prints 1 (released) / 0 (pressed), LED lights while pressed.
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Digital.InputPullupSerial = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Digital.InputPullupSerial",

    docString: "<b>InputPullupSerial</b> - Arduino example (02.Digital/InputPullupSerial)<br/>Reads pin 2 with internal pull-up, prints state and turns LED on pin 13 on when button is pressed (inverted logic).<ul><li><i>Wiring:</i> Push button between pin 2 and GND, no resistor needed.</li><li><i>Expected:</i> Serial Monitor 9600 baud prints 1 (released) / 0 (pressed), LED lights while pressed.</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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
        shape = this.canvas.paper.path('M8,18L22,18L22,40L8,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M22,23L28,23');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M22,29L28,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M22,35L28,35');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'I/O');
        shape.attr({"x":42,"y":33,"text-anchor":"middle","text":"I/O","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Pullup');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Pullup","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "c00b5881-1177-7f58-46ff-d93a96d3ec21",
    "x": 863.771484375,
    "y": 30,
    "width": 702.673828125,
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
        "id": "68ef2a8c-fbb3-d0a3-3c5d-f6da0bc4202e",
        "x": 317.3232421875,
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
        "id": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb",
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
            "id": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb-in0",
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
            "name": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb-out0",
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
            "name": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb-out0",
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
    "id": "973a7414-2d63-a3a2-6892-018f105f5c9f",
    "x": 1491.4453125,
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
    "composite": "c00b5881-1177-7f58-46ff-d93a96d3ec21",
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
    "id": "132f3dba-899d-1eb7-1a01-eb4b9879d81e",
    "x": 1318.771484375,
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
    "composite": "c00b5881-1177-7f58-46ff-d93a96d3ec21",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "13",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.digitalWrite",
    "id": "05249305-47a5-4d8c-d9fd-59f31e0902a8",
    "x": 1356.4453125,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_digitalWrite",
    "composite": "c00b5881-1177-7f58-46ff-d93a96d3ec21",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Not",
    "id": "226ee12f-92bd-f4b3-d8de-7f94f190f1e9",
    "x": 1220.771484375,
    "y": 140,
    "width": 80,
    "height": 30,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Not",
    "composite": "c00b5881-1177-7f58-46ff-d93a96d3ec21",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "68753807-4e6e-02c0-e8f6-a107a6646640",
    "x": 1076.771484375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "c00b5881-1177-7f58-46ff-d93a96d3ec21",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "c4304e2d-73b4-c22d-b11b-eb6e3ba23ded",
    "x": 901.771484375,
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
    "composite": "c00b5881-1177-7f58-46ff-d93a96d3ec21",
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
    "id": "e5facbba-19d0-7121-5fa4-dd19b748325d",
    "x": 932.771484375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_digitalRead",
    "composite": "c00b5881-1177-7f58-46ff-d93a96d3ec21",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.begin",
    "id": "ef1b785b-e88b-d7f7-9234-39c931b0e78c",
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
    "id": "a08ac475-4160-c4e0-aaa2-8d35c107f3b3",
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
    "type": "HwArduino.IO.Digital.pinMode",
    "id": "d76222ae-72fd-c05a-41be-da1fcc0940d2",
    "x": 445.771484375,
    "y": 220,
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
    "id": "0c29d45e-f9ea-f032-512f-8c0e175b04ba",
    "x": 414.771484375,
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
    "id": "5df12996-24d5-aa7e-0588-616582ea35d6",
    "x": 213.021484375,
    "y": 239.9999998,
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
    "text": "INPUT_PULLUP",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.pinMode",
    "id": "c31a8b4a-959a-c3fa-3872-0cdc4c53141f",
    "x": 723.771484375,
    "y": 220,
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
    "id": "83f4ae0a-a2f0-458c-28cf-781c4e418457",
    "x": 686.09765625,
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
    "text": "13",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Constants.PinMode",
    "id": "b0c4a651-f81b-9027-bf3f-33b43b894ab7",
    "x": 569.771484375,
    "y": 239.9999998,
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
    "id": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb",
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
        "id": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb-in0",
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
        "name": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb-out0",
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
        "name": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb-out0",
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
    "id": "2036c50e-9377-594f-2e6a-78f806a2ebde",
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
        "x": 1032.771484375,
        "y": 263.9999998
      },
      {
        "x": 1076.771484375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e5facbba-19d0-7121-5fa4-dd19b748325d",
      "port": "errorOut"
    },
    "target": {
      "node": "68753807-4e6e-02c0-e8f6-a107a6646640",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "453b7878-98dd-d81d-3b58-aad706271bb5",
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
        "y": 263.9999998
      },
      {
        "x": 445.771484375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "ef1b785b-e88b-d7f7-9234-39c931b0e78c",
      "port": "errorOut"
    },
    "target": {
      "node": "d76222ae-72fd-c05a-41be-da1fcc0940d2",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1e8826a9-05c5-0ca5-548d-11e1afd6e81b",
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
        "x": 1300.771484375,
        "y": 155
      },
      {
        "x": 1328.6083984375,
        "y": 155
      },
      {
        "x": 1328.6083984375,
        "y": 251.9999998
      },
      {
        "x": 1356.4453125,
        "y": 251.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "226ee12f-92bd-f4b3-d8de-7f94f190f1e9",
      "port": "out1"
    },
    "target": {
      "node": "05249305-47a5-4d8c-d9fd-59f31e0902a8",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b0764f7b-6167-5620-6f17-8d70e24b95eb",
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
        "x": 1032.771484375,
        "y": 239.9999998
      },
      {
        "x": 1126.771484375,
        "y": 239.9999998
      },
      {
        "x": 1126.771484375,
        "y": 155
      },
      {
        "x": 1220.771484375,
        "y": 155
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e5facbba-19d0-7121-5fa4-dd19b748325d",
      "port": "value"
    },
    "target": {
      "node": "226ee12f-92bd-f4b3-d8de-7f94f190f1e9",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "55284f17-0df8-6dac-537d-d5cd28a0a4f9",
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
        "x": 1032.771484375,
        "y": 239.9999998
      },
      {
        "x": 1076.771484375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e5facbba-19d0-7121-5fa4-dd19b748325d",
      "port": "value"
    },
    "target": {
      "node": "68753807-4e6e-02c0-e8f6-a107a6646640",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "4577ccb4-782c-bb40-3306-36a3ae2f131a",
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
        "x": 919.621484375,
        "y": 239.9999998
      },
      {
        "x": 932.771484375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c4304e2d-73b4-c22d-b11b-eb6e3ba23ded",
      "port": "out1"
    },
    "target": {
      "node": "e5facbba-19d0-7121-5fa4-dd19b748325d",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c41e164a-970f-3eea-bc39-c3f0987e41fd",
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
        "x": 710.95517578125,
        "y": 239.9999998
      },
      {
        "x": 723.771484375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "83f4ae0a-a2f0-458c-28cf-781c4e418457",
      "port": "out1"
    },
    "target": {
      "node": "c31a8b4a-959a-c3fa-3872-0cdc4c53141f",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "4b635890-4a3f-f21c-cf7c-2297ee754d07",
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
        "x": 432.621484375,
        "y": 239.9999998
      },
      {
        "x": 445.771484375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "0c29d45e-f9ea-f032-512f-8c0e175b04ba",
      "port": "out1"
    },
    "target": {
      "node": "d76222ae-72fd-c05a-41be-da1fcc0940d2",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6c263708-76f5-6295-5224-432d3baf90b1",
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
      "node": "a08ac475-4160-c4e0-aaa2-8d35c107f3b3",
      "port": "out1"
    },
    "target": {
      "node": "ef1b785b-e88b-d7f7-9234-39c931b0e78c",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9a220f01-23c2-35b2-6ad9-19f40b26e694",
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
        "x": 312.75836351414307,
        "y": 250.6004333695055
      },
      {
        "x": 379.26492394457154,
        "y": 250.6004333695055
      },
      {
        "x": 379.26492394457154,
        "y": 251.9999998
      },
      {
        "x": 445.771484375,
        "y": 251.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5df12996-24d5-aa7e-0588-616582ea35d6",
      "port": "out1"
    },
    "target": {
      "node": "d76222ae-72fd-c05a-41be-da1fcc0940d2",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8e53ee50-1ebf-aa38-c48c-7870137f56e2",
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
        "x": 629.989977440143,
        "y": 250.6004333695055
      },
      {
        "x": 676.8807309075714,
        "y": 250.6004333695055
      },
      {
        "x": 676.8807309075714,
        "y": 251.9999998
      },
      {
        "x": 723.771484375,
        "y": 251.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b0c4a651-f81b-9027-bf3f-33b43b894ab7",
      "port": "out1"
    },
    "target": {
      "node": "c31a8b4a-959a-c3fa-3872-0cdc4c53141f",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2ee1fb68-f586-5dab-666d-e87076196d21",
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
        "x": 1343.62900390625,
        "y": 239.9999998
      },
      {
        "x": 1356.4453125,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "132f3dba-899d-1eb7-1a01-eb4b9879d81e",
      "port": "out1"
    },
    "target": {
      "node": "05249305-47a5-4d8c-d9fd-59f31e0902a8",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "22d609d9-6e08-38fb-6515-69250fd4c0bd",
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
        "x": 1529.95283203125,
        "y": 312
      },
      {
        "x": 1544.6857031250001,
        "y": 312
      },
      {
        "x": 1544.6857031250001,
        "y": 304.5
      },
      {
        "x": 1559.41857421875,
        "y": 304.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "973a7414-2d63-a3a2-6892-018f105f5c9f",
      "port": "out1"
    },
    "target": {
      "node": "c00b5881-1177-7f58-46ff-d93a96d3ec21",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0f1c6df6-ca8e-0e02-1870-856dd4c45d21",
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
        "x": 545.771484375,
        "y": 263.9999998
      },
      {
        "x": 723.771484375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d76222ae-72fd-c05a-41be-da1fcc0940d2",
      "port": "errorOut"
    },
    "target": {
      "node": "c31a8b4a-959a-c3fa-3872-0cdc4c53141f",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ed9a3fb7-2e73-5836-84cf-216e98d6aaba",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb",
      "targetPortName": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 823.771484375,
        "y": 263.9999998
      },
      {
        "x": 836.271484375,
        "y": 263.9999998
      },
      {
        "x": 836.271484375,
        "y": 263
      },
      {
        "x": 848.771484375,
        "y": 263
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c31a8b4a-959a-c3fa-3872-0cdc4c53141f",
      "port": "errorOut"
    },
    "target": {
      "node": "c00b5881-1177-7f58-46ff-d93a96d3ec21",
      "port": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "4890c525-2326-2d29-6dbc-4aee03c04de0",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb",
      "sourcePortName": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 878.771484375,
        "y": 263
      },
      {
        "x": 905.771484375,
        "y": 263
      },
      {
        "x": 905.771484375,
        "y": 263.9999998
      },
      {
        "x": 932.771484375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c00b5881-1177-7f58-46ff-d93a96d3ec21",
      "port": "f2f9d659-51c0-6ff4-6aa7-66a87d47a3fb-out0"
    },
    "target": {
      "node": "e5facbba-19d0-7121-5fa4-dd19b748325d",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "df36484f-79c9-decb-1282-8a6a88221e2e",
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
        "x": 1176.771484375,
        "y": 263.9999998
      },
      {
        "x": 1356.4453125,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "68753807-4e6e-02c0-e8f6-a107a6646640",
      "port": "errorOut"
    },
    "target": {
      "node": "05249305-47a5-4d8c-d9fd-59f31e0902a8",
      "port": "errorIn"
    }
  }
],

    setPersistentAttributes: function(memento){
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);
    },

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAQAElEQVR4AeydCdBVYxjHn/tlyZYsRShbYx/JUsNkCSXZFSHbRzVT1gqDMKjsKUtlJpRtFBENGhQay9izjCVClCVZ0r7n/t657+nc7+7fOfc77z33+eZ7zrsv5//+z7ude563Zp3+KQJlRKBG9E8RKCMCSrAygqtZiyjBlAVlRUAJVlZ4NXMlmHKgrAgowcoKbxkzr5CsAxGsbdu2ohJ/DIJwORDBghSsaasDgVAINmPGDFGJHwZhPAKhECyMimge8URACRbPdnXmrpRgzjRFPCuiBMtoV/UIEwElWJhoal4ZCCjBMiBRjzARUIKFiabmlYGAEiwDEvUIEwFnCTZs2DDZZJNNCsoee+whf/zxR5iYRJrXyy+/bO4ZM9KKhFS4swSz98e7zosuukhyyZlnnimNGze20dV0DIGGJFi9br1bt24ycuTInDJkyBBp2rRpvfLWROVHwHmClR8CLaGcCMSGYKtWrZKePXua+cuYMWPSMHvhhRdks802M+HEI3DhwoUyaNAg2W233Uwa5nvbbrut9OvXT+bNm0cUI7zE32abbYQ8Ro8e7cVv0aKF3HfffbJixQp59dVXpU2bNiafrbfeWm677Tax5ZAJ8ynyf+aZZ+Tqq6+WJk2amLikId9169YRLa/8+uuvpm42LeXfcMMNsmTJkrzpog6MDcE23HBDufXWW2X77bc3DfzDDz8YbH/++We5/vrrZeeddzb+xJs/f7507txZRowYIV26dJHHH39cIM9BBx0kY8eONQ25bNkyk95e7rrrLpN/nz595MEHHxSIdO2118p5550ntbW10qNHD5PHrrvuKoMHD5Zx48bZpJ555ZVXmrKoD3msXr1azj77bLn//vu9ONksn376qbRv316efPJJ6d27t8mja9euwkLojDPOkP/++y9bMif8nCcYTylPfy6hd7BI7r777oZErCrvueceWbp0qQwdOlQgGb0KJCPuBx98ILNmzRLijBo1SmikCy+8UF566SU56aST5O2335bvv/+eqJ788ssvpqeCVBdffLHQS26wwQbG79lnnzUkJo+JEyfKdtttJ6+88oosX77cS4+Fnor62jwoB1JDsNmzZxMlQyA694A5bdo0j1SPPPKIPPHEE/LWW2/JAw88kJHOFQ/nCVZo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",

});
