/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Analog.Fading - same program as official Arduino example 03.Analog/Fading.
 *  Fades LED on pin 9 in and out by analogWrite in two for loops (0..255 and 255..0, step 5, 30 ms per step).
 *  Wiring: LED with 220 ohm resistor on pin 9 (PWM pin).
 *  Expected: LED slowly fades in and out (about 1.5 s each way).
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Analog.Fading = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Analog.Fading",

    docString: "<b>Fading</b> - Arduino example (03.Analog/Fading)<br/>Fades LED on pin 9 in and out by analogWrite in two for loops (0..255 and 255..0, step 5, 30 ms per step).<ul><li><i>Wiring:</i> LED with 220 ohm resistor on pin 9 (PWM pin).</li><li><i>Expected:</i> LED slowly fades in and out (about 1.5 s each way).</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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
        shape = this.canvas.paper.path('M7,29L19,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M15,25L19,29L15,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M23,38L23,20L27,20L27,38L34,38L34,20L42,20L42,38L46,38L46,20L52,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#2E7BB5","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Fading');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Fading","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "6ba4499b-1f46-eeda-7018-254a6d3adf22",
    "x": 60,
    "y": 50,
    "width": 1457.04296875,
    "height": 335,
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
        "id": "142735c7-7a72-5582-2c8a-42fb3c7bf0e4",
        "x": 694.5078125,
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
      }
    ],
    "ports": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "e690708c-608b-680a-75ca-c2d832a55449",
    "x": 1442.04296875,
    "y": 350,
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
    "composite": "6ba4499b-1f46-eeda-7018-254a6d3adf22",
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
    "id": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
    "x": 751.021484375,
    "y": 90,
    "width": 656.021484375,
    "height": 240,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isLoop": true
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_ForLoop",
    "composite": "6ba4499b-1f46-eeda-7018-254a6d3adf22",
    "bgColor": "#F0F0F0",
    "color": "#0000FF",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "1ff08829-e8e0-6d9d-138f-926d6c188519",
        "x": 300.5,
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
        "id": "d73c00de-a240-e5d5-48fe-f71bc82a9a67",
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
            "id": "d73c00de-a240-e5d5-48fe-f71bc82a9a67-in0",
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
            "name": "d73c00de-a240-e5d5-48fe-f71bc82a9a67-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "d73c00de-a240-e5d5-48fe-f71bc82a9a67-out0",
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
            "name": "d73c00de-a240-e5d5-48fe-f71bc82a9a67-out0",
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
        "locatorY": 77.29166666666667
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "8a0d7817-b055-17e2-8894-9500de443ee0",
    "x": 1229.369140625,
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
    "composite": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
    "bgColor": "#FFFFFF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "30",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "2b10dba8-ae01-8986-856d-570337fe7087",
    "x": 1267.04296875,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "9be24b53-2ea2-61df-a001-5bebdc9fd6b3",
    "x": 1080.369140625,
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
    "composite": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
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
    "type": "HwArduino.IO.Analog.analogWrite",
    "id": "df998aa4-252a-da0a-b3c2-52668bb2ed38",
    "x": 1111.369140625,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Analog_analogWrite",
    "composite": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "fc80f23d-a24f-89e1-4fec-0ebc6a460066",
    "x": 938.021484375,
    "y": 171.9999998,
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
    "composite": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "255",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Math.Basic.Subtract",
    "id": "f66c0198-f332-14a6-c179-1a1484af86cd",
    "x": 982.369140625,
    "y": 170,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Subtract",
    "composite": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "c934bd22-fbe0-7bf4-44fb-818596c1b958",
    "x": 809.021484375,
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
    "composite": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "5",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Math.Basic.Multiply",
    "id": "d3b4da6e-754b-9631-b401-51370b0e9713",
    "x": 840.021484375,
    "y": 170,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Multiply",
    "composite": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "0c4a054e-d2a7-840d-59b8-7f0b8809298e",
    "x": 713.34765625,
    "y": 102,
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
    "composite": "6ba4499b-1f46-eeda-7018-254a6d3adf22",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "52",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.ForLoop",
    "id": "3a702536-c0b1-51b6-b3dd-44e33a90de50",
    "x": 143.673828125,
    "y": 90,
    "width": 513.673828125,
    "height": 240,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isLoop": true
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_ForLoop",
    "composite": "6ba4499b-1f46-eeda-7018-254a6d3adf22",
    "bgColor": "#F0F0F0",
    "color": "#0000FF",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "df44045e-b4a1-a367-ebe8-ac4adc5e8230",
        "x": 229.326171875,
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
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "c15f253d-b2cc-10a0-4203-5091db2df698",
        "x": 498.673828125,
        "y": 185.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true,
          "executionOrder": -1
        },
        "cssClass": "GraphLang_Shapes_Basic_RightTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "c15f253d-b2cc-10a0-4203-5091db2df698-in0",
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
            "name": "c15f253d-b2cc-10a0-4203-5091db2df698-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "c15f253d-b2cc-10a0-4203-5091db2df698-out0",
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
            "name": "c15f253d-b2cc-10a0-4203-5091db2df698-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#636363",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.RightRelPortLocator",
        "locatorX": 15,
        "locatorY": 77.29166666666667
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "b12fea7a-8f5c-804e-a347-3e7ac5a6a4b6",
    "x": 479.673828125,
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
    "composite": "3a702536-c0b1-51b6-b3dd-44e33a90de50",
    "bgColor": "#FFFFFF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "30",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "6e070640-5f7e-4800-53f1-fa85fd381b7a",
    "x": 517.34765625,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "3a702536-c0b1-51b6-b3dd-44e33a90de50",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "34aa8866-f5c6-fd7d-aa41-2c5e05fa6152",
    "x": 330.673828125,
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
    "composite": "3a702536-c0b1-51b6-b3dd-44e33a90de50",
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
    "type": "HwArduino.IO.Analog.analogWrite",
    "id": "b754b033-d20b-f28b-dc24-b435edf09615",
    "x": 361.673828125,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Analog_analogWrite",
    "composite": "3a702536-c0b1-51b6-b3dd-44e33a90de50",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "db15138c-66f3-0a40-6146-db23a0af8382",
    "x": 201.673828125,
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
    "composite": "3a702536-c0b1-51b6-b3dd-44e33a90de50",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "5",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Math.Basic.Multiply",
    "id": "bbdef3d8-79a0-2454-2eca-8ab9e7d6bfca",
    "x": 232.673828125,
    "y": 170,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Multiply",
    "composite": "3a702536-c0b1-51b6-b3dd-44e33a90de50",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "c073fefd-c8c1-bfce-0be3-c48de3f5d129",
    "x": 106,
    "y": 102,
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
    "composite": "6ba4499b-1f46-eeda-7018-254a6d3adf22",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "52",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "d73c00de-a240-e5d5-48fe-f71bc82a9a67",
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
        "id": "d73c00de-a240-e5d5-48fe-f71bc82a9a67-in0",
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
        "name": "d73c00de-a240-e5d5-48fe-f71bc82a9a67-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "d73c00de-a240-e5d5-48fe-f71bc82a9a67-out0",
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
        "name": "d73c00de-a240-e5d5-48fe-f71bc82a9a67-out0",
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
    "type": "GraphLang.Shapes.Basic.RightTunnel",
    "id": "c15f253d-b2cc-10a0-4203-5091db2df698",
    "x": 498.673828125,
    "y": 185.5,
    "width": 30,
    "height": 15,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "isTunnel": true,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_RightTunnel",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "c15f253d-b2cc-10a0-4203-5091db2df698-in0",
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
        "name": "c15f253d-b2cc-10a0-4203-5091db2df698-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "c15f253d-b2cc-10a0-4203-5091db2df698-out0",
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
        "name": "c15f253d-b2cc-10a0-4203-5091db2df698-out0",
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
    "id": "a88aab16-d881-ba98-9cc2-dd727c66cc9d",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "c15f253d-b2cc-10a0-4203-5091db2df698",
      "sourcePortName": "c15f253d-b2cc-10a0-4203-5091db2df698-out0",
      "targetTunnel": "d73c00de-a240-e5d5-48fe-f71bc82a9a67",
      "targetPortName": "d73c00de-a240-e5d5-48fe-f71bc82a9a67-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 672.34765625,
        "y": 283
      },
      {
        "x": 736.021484375,
        "y": 283
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3a702536-c0b1-51b6-b3dd-44e33a90de50",
      "port": "c15f253d-b2cc-10a0-4203-5091db2df698-out0"
    },
    "target": {
      "node": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
      "port": "d73c00de-a240-e5d5-48fe-f71bc82a9a67-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f93e57b6-edcd-ab9b-a310-00c9595143da",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "c15f253d-b2cc-10a0-4203-5091db2df698",
      "targetPortName": "c15f253d-b2cc-10a0-4203-5091db2df698-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 617.34765625,
        "y": 283.9999998
      },
      {
        "x": 629.84765625,
        "y": 283.9999998
      },
      {
        "x": 629.84765625,
        "y": 283
      },
      {
        "x": 642.34765625,
        "y": 283
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6e070640-5f7e-4800-53f1-fa85fd381b7a",
      "port": "error_out"
    },
    "target": {
      "node": "3a702536-c0b1-51b6-b3dd-44e33a90de50",
      "port": "c15f253d-b2cc-10a0-4203-5091db2df698-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f040ec61-5ae7-9de9-9a6e-c5a60e270737",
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
        "x": 1211.369140625,
        "y": 283.9999998
      },
      {
        "x": 1267.04296875,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "df998aa4-252a-da0a-b3c2-52668bb2ed38",
      "port": "errorOut"
    },
    "target": {
      "node": "2b10dba8-ae01-8986-856d-570337fe7087",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "55bcbb7b-62a4-dc2a-45d3-da551f55bcde",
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
        "x": 1480.55048828125,
        "y": 362
      },
      {
        "x": 1491.511513671875,
        "y": 362
      },
      {
        "x": 1491.511513671875,
        "y": 351.5
      },
      {
        "x": 1502.4725390625001,
        "y": 351.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e690708c-608b-680a-75ca-c2d832a55449",
      "port": "out1"
    },
    "target": {
      "node": "6ba4499b-1f46-eeda-7018-254a6d3adf22",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "03aec957-a7ba-ef1a-970c-d8b92ae21648",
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
        "x": 738.20517578125,
        "y": 114
      },
      {
        "x": 746.429333984375,
        "y": 114
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "0c4a054e-d2a7-840d-59b8-7f0b8809298e",
      "port": "out1"
    },
    "target": {
      "node": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
      "port": "iterationTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "4d8452e1-938c-6c5a-2af0-75dd8bd9199f",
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
        "x": 764.1419140625,
        "y": 114
      },
      {
        "x": 802.0816992187499,
        "y": 114
      },
      {
        "x": 802.0816992187499,
        "y": 183.9999998
      },
      {
        "x": 840.021484375,
        "y": 183.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
      "port": "iterationTerminalOutput"
    },
    "target": {
      "node": "d3b4da6e-754b-9631-b401-51370b0e9713",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "800e27ab-7ce2-b572-69df-3190edeba91d",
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
        "x": 1062.369140625,
        "y": 200
      },
      {
        "x": 1086.869140625,
        "y": 200
      },
      {
        "x": 1086.869140625,
        "y": 271.9999998
      },
      {
        "x": 1111.369140625,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f66c0198-f332-14a6-c179-1a1484af86cd",
      "port": "out1"
    },
    "target": {
      "node": "df998aa4-252a-da0a-b3c2-52668bb2ed38",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "80325358-94c4-7c3e-6c8f-72493960da5f",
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
        "x": 920.021484375,
        "y": 200
      },
      {
        "x": 951.1953125,
        "y": 200
      },
      {
        "x": 951.1953125,
        "y": 216.0000002
      },
      {
        "x": 982.369140625,
        "y": 216.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d3b4da6e-754b-9631-b401-51370b0e9713",
      "port": "out1"
    },
    "target": {
      "node": "f66c0198-f332-14a6-c179-1a1484af86cd",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d0b5338d-021b-a184-4572-9f7a55496f23",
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
        "x": 130.85751953125,
        "y": 114
      },
      {
        "x": 140.078111328125,
        "y": 114
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c073fefd-c8c1-bfce-0be3-c48de3f5d129",
      "port": "out1"
    },
    "target": {
      "node": "3a702536-c0b1-51b6-b3dd-44e33a90de50",
      "port": "iterationTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f6452614-053f-91a5-32e1-5e33086f9c73",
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
        "x": 153.9473046875,
        "y": 114
      },
      {
        "x": 193.31056640625002,
        "y": 114
      },
      {
        "x": 193.31056640625002,
        "y": 183.9999998
      },
      {
        "x": 232.673828125,
        "y": 183.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3a702536-c0b1-51b6-b3dd-44e33a90de50",
      "port": "iterationTerminalOutput"
    },
    "target": {
      "node": "bbdef3d8-79a0-2454-2eca-8ab9e7d6bfca",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1d432b66-558a-073d-ff31-87f9d60a0323",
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
        "x": 312.673828125,
        "y": 200
      },
      {
        "x": 337.173828125,
        "y": 200
      },
      {
        "x": 337.173828125,
        "y": 271.9999998
      },
      {
        "x": 361.673828125,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "bbdef3d8-79a0-2454-2eca-8ab9e7d6bfca",
      "port": "out1"
    },
    "target": {
      "node": "b754b033-d20b-f28b-dc24-b435edf09615",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "60acdca4-c5ac-c45a-9a8a-b63da26c7c3a",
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
        "x": 219.523828125,
        "y": 216.0000002
      },
      {
        "x": 232.673828125,
        "y": 216.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "db15138c-66f3-0a40-6146-db23a0af8382",
      "port": "out1"
    },
    "target": {
      "node": "bbdef3d8-79a0-2454-2eca-8ab9e7d6bfca",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8999aac1-7058-7e58-8d5b-63a4565608e7",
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
        "x": 348.523828125,
        "y": 259.9999998
      },
      {
        "x": 361.673828125,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "34aa8866-f5c6-fd7d-aa41-2c5e05fa6152",
      "port": "out1"
    },
    "target": {
      "node": "b754b033-d20b-f28b-dc24-b435edf09615",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "96965345-ee02-438d-e4f3-b3cf5120d037",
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
        "x": 504.53134765625,
        "y": 259.9999998
      },
      {
        "x": 517.34765625,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b12fea7a-8f5c-804e-a347-3e7ac5a6a4b6",
      "port": "out1"
    },
    "target": {
      "node": "6e070640-5f7e-4800-53f1-fa85fd381b7a",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d4d64fe6-9027-97af-b29f-49e185cdcfac",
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
        "x": 826.871484375,
        "y": 216.0000002
      },
      {
        "x": 840.021484375,
        "y": 216.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c934bd22-fbe0-7bf4-44fb-818596c1b958",
      "port": "out1"
    },
    "target": {
      "node": "d3b4da6e-754b-9631-b401-51370b0e9713",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2334f807-1116-61a1-e543-7bbe564040b8",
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
        "x": 969.8865234375,
        "y": 183.9999998
      },
      {
        "x": 982.369140625,
        "y": 183.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fc80f23d-a24f-89e1-4fec-0ebc6a460066",
      "port": "out1"
    },
    "target": {
      "node": "f66c0198-f332-14a6-c179-1a1484af86cd",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "15a759e6-4d28-d76f-d1b4-576123de8597",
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
        "x": 1098.219140625,
        "y": 259.9999998
      },
      {
        "x": 1111.369140625,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "9be24b53-2ea2-61df-a001-5bebdc9fd6b3",
      "port": "out1"
    },
    "target": {
      "node": "df998aa4-252a-da0a-b3c2-52668bb2ed38",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "56056839-a379-eee4-91f6-1c1131fb1e26",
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
        "x": 1254.22666015625,
        "y": 259.9999998
      },
      {
        "x": 1267.04296875,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8a0d7817-b055-17e2-8894-9500de443ee0",
      "port": "out1"
    },
    "target": {
      "node": "2b10dba8-ae01-8986-856d-570337fe7087",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b489bba1-9198-bc94-c8fd-389f80aaaeac",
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
        "x": 461.673828125,
        "y": 283.9999998
      },
      {
        "x": 517.34765625,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b754b033-d20b-f28b-dc24-b435edf09615",
      "port": "errorOut"
    },
    "target": {
      "node": "6e070640-5f7e-4800-53f1-fa85fd381b7a",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0ecaa409-09d8-1b55-a213-d36d3512e2a8",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "d73c00de-a240-e5d5-48fe-f71bc82a9a67",
      "sourcePortName": "d73c00de-a240-e5d5-48fe-f71bc82a9a67-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 766.021484375,
        "y": 283
      },
      {
        "x": 938.6953125,
        "y": 283
      },
      {
        "x": 938.6953125,
        "y": 283.9999998
      },
      {
        "x": 1111.369140625,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5bfbde85-6e28-5e76-2d24-3cb6ff283195",
      "port": "d73c00de-a240-e5d5-48fe-f71bc82a9a67-out0"
    },
    "target": {
      "node": "df998aa4-252a-da0a-b3c2-52668bb2ed38",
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
