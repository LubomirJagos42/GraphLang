/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Analog.AnalogInOutSerial - same program as official Arduino example 03.Analog/AnalogInOutSerial.
 *  Reads A0, maps it to 0..255, sets PWM on pin 9 and prints both values.
 *  Wiring: Potentiometer: outer legs 5V and GND, middle leg to A0. LED with 220 ohm resistor on pin 9.
 *  Expected: LED brightness follows potentiometer, Serial Monitor 9600 baud prints sensor = ... output = ...
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Analog.AnalogInOutSerial = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Analog.AnalogInOutSerial",

    docString: "<b>AnalogInOutSerial</b> - Arduino example (03.Analog/AnalogInOutSerial)<br/>Reads A0, maps it to 0..255, sets PWM on pin 9 and prints both values.<ul><li><i>Wiring:</i> Potentiometer: outer legs 5V and GND, middle leg to A0. LED with 220 ohm resistor on pin 9.</li><li><i>Expected:</i> LED brightness follows potentiometer, Serial Monitor 9600 baud prints sensor = ... output = ...</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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
        shape = this.canvas.paper.path('M12,22L12,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#2E7BB5","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M48,16L48,42');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#2E7BB5","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M12,22L48,16');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M12,36L48,42');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M18,29L42,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M38,25L42,29L38,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'InOut');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"InOut","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
    "x": 229.021484375,
    "y": 30,
    "width": 1485.125,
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
        "id": "6778c2fb-4817-c0aa-3ba3-82240fb91aea",
        "x": 708.548828125,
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
        "id": "9af0c846-7bcd-6b41-6073-3ab346d34a49",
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
            "id": "9af0c846-7bcd-6b41-6073-3ab346d34a49-in0",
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
            "name": "9af0c846-7bcd-6b41-6073-3ab346d34a49-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "9af0c846-7bcd-6b41-6073-3ab346d34a49-out0",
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
            "name": "9af0c846-7bcd-6b41-6073-3ab346d34a49-out0",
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
    "id": "f8fc1ced-0cf2-080c-fbac-18f5637d3f3e",
    "x": 1639.146484375,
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
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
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
    "id": "9c0b6f35-0580-0c88-bfb6-754d052c8590",
    "x": 1473.146484375,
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
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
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
    "type": "HwArduino.Time.delay",
    "id": "d231b758-2164-c7d2-b86d-c3827fd90d0b",
    "x": 1504.146484375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "c2ee713e-738d-f08b-b023-6545c3876596",
    "x": 1355.146484375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "90f3fff4-18b2-35b1-59d4-d0edcf2067c6",
    "x": 1132.427734375,
    "y": 227.9999998,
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
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "\\t output = ",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "7ff71c94-806e-724d-f6c6-3dc88f66b590",
    "x": 1211.146484375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "be729471-bf2d-6efa-7b57-44794faf0f83",
    "x": 1014.427734375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "63e53e84-93bf-7235-172d-296cbcb67527",
    "x": 800.068359375,
    "y": 227.9999998,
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
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "sensor = ",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "34f25536-2348-d474-09cf-3df4cbcc9ef2",
    "x": 870.427734375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "51d0c571-4579-671b-f0ea-790568cb551a",
    "x": 651.068359375,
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
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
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
    "id": "8bf9111b-8437-e5f8-c171-3496a2f51ba7",
    "x": 682.068359375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Analog_analogWrite",
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "6b9251c7-7c04-81f1-3569-cc221002f1cf",
    "x": 437.69921875,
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
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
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
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "9df1c09f-84d1-858d-d046-c9c98de3fca9",
    "x": 502.068359375,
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
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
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
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "3c8f1d9e-332f-7bff-6812-2338ae240dac",
    "x": 431.025390625,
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
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1023",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "1caeba1a-4fb6-7c97-267e-a301c5aadcbc",
    "x": 502.068359375,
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
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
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
    "type": "HwArduino.Math.map",
    "id": "bee01415-8159-1405-3d1b-c6df13223a8f",
    "x": 533.068359375,
    "y": 130,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Math_map",
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.ArduinoAnalogPin",
    "id": "c0c38a94-2bdb-1755-569e-579b7a513f16",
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
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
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
    "id": "a0c3570d-59d0-d593-5ee7-483ad807f352",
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
    "composite": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.begin",
    "id": "c4c10b64-7ca5-56a5-bd10-ad96cb6243a1",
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
    "id": "513e22a3-0495-b3e9-8a27-27458f120434",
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
    "id": "9af0c846-7bcd-6b41-6073-3ab346d34a49",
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
        "id": "9af0c846-7bcd-6b41-6073-3ab346d34a49-in0",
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
        "name": "9af0c846-7bcd-6b41-6073-3ab346d34a49-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "9af0c846-7bcd-6b41-6073-3ab346d34a49-out0",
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
        "name": "9af0c846-7bcd-6b41-6073-3ab346d34a49-out0",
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
    "id": "5a57f3a0-e683-23be-c4a0-c06bee065e20",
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
        "x": 1311.146484375,
        "y": 263.9999998
      },
      {
        "x": 1355.146484375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7ff71c94-806e-724d-f6c6-3dc88f66b590",
      "port": "errorOut"
    },
    "target": {
      "node": "c2ee713e-738d-f08b-b023-6545c3876596",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "06254bf5-35f0-51fa-999a-b5f61c0b976d",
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
        "x": 970.427734375,
        "y": 263.9999998
      },
      {
        "x": 1014.427734375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "34f25536-2348-d474-09cf-3df4cbcc9ef2",
      "port": "errorOut"
    },
    "target": {
      "node": "be729471-bf2d-6efa-7b57-44794faf0f83",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7bb84fcc-3056-b082-ea01-99f4513b5918",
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
        "x": 682.068359375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "a0c3570d-59d0-d593-5ee7-483ad807f352",
      "port": "errorOut"
    },
    "target": {
      "node": "8bf9111b-8437-e5f8-c171-3496a2f51ba7",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f844e90d-bd1c-742c-ab00-040452387512",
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
        "x": 1490.996484375,
        "y": 239.9999998
      },
      {
        "x": 1504.146484375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "9c0b6f35-0580-0c88-bfb6-754d052c8590",
      "port": "out1"
    },
    "target": {
      "node": "d231b758-2164-c7d2-b86d-c3827fd90d0b",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "311872ac-4515-ac3b-3df1-32c1b28ccb2c",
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
        "x": 1200.382421875,
        "y": 239.9999998
      },
      {
        "x": 1211.146484375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "90f3fff4-18b2-35b1-59d4-d0edcf2067c6",
      "port": "out1"
    },
    "target": {
      "node": "7ff71c94-806e-724d-f6c6-3dc88f66b590",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "cd372540-da10-d1c8-30f4-b1edd19c845c",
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
        "x": 859.245703125,
        "y": 239.9999998
      },
      {
        "x": 870.427734375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "63e53e84-93bf-7235-172d-296cbcb67527",
      "port": "out1"
    },
    "target": {
      "node": "34f25536-2348-d474-09cf-3df4cbcc9ef2",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0a56cbef-6188-d1a4-3ba6-c3473f3093e6",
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
        "x": 668.918359375,
        "y": 239.9999998
      },
      {
        "x": 682.068359375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "51d0c571-4579-671b-f0ea-790568cb551a",
      "port": "out1"
    },
    "target": {
      "node": "8bf9111b-8437-e5f8-c171-3496a2f51ba7",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6c03dafc-c5fe-6dda-b460-df624e16d90a",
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
        "x": 469.5642578125,
        "y": 179.9999998
      },
      {
        "x": 533.068359375,
        "y": 179.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6b9251c7-7c04-81f1-3569-cc221002f1cf",
      "port": "out1"
    },
    "target": {
      "node": "bee01415-8159-1405-3d1b-c6df13223a8f",
      "port": "toHigh"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5dde89e9-380e-ca33-a2ef-2feba796ae09",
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
        "x": 469.89794921875,
        "y": 160
      },
      {
        "x": 533.068359375,
        "y": 160
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3c8f1d9e-332f-7bff-6812-2338ae240dac",
      "port": "out1"
    },
    "target": {
      "node": "bee01415-8159-1405-3d1b-c6df13223a8f",
      "port": "fromHigh"
    }
  },
  {
    "type": "HoverConnection",
    "id": "93c8f9e8-464e-c041-8560-301c9111cd09",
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
      "node": "c0c38a94-2bdb-1755-569e-579b7a513f16",
      "port": "out1"
    },
    "target": {
      "node": "a0c3570d-59d0-d593-5ee7-483ad807f352",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8bc44658-47ee-0125-debb-75c34e3d0dd6",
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
      "node": "513e22a3-0495-b3e9-8a27-27458f120434",
      "port": "out1"
    },
    "target": {
      "node": "c4c10b64-7ca5-56a5-bd10-ad96cb6243a1",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d8169422-7404-3d39-18b1-f96cd7356bb0",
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
        "x": 519.918359375,
        "y": 149.9999998
      },
      {
        "x": 533.068359375,
        "y": 149.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "1caeba1a-4fb6-7c97-267e-a301c5aadcbc",
      "port": "out1"
    },
    "target": {
      "node": "bee01415-8159-1405-3d1b-c6df13223a8f",
      "port": "fromLow"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8e1f9d3a-381d-6511-a720-f9108837bb61",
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
        "x": 519.918359375,
        "y": 170.0000002
      },
      {
        "x": 533.068359375,
        "y": 170.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "9df1c09f-84d1-858d-d046-c9c98de3fca9",
      "port": "out1"
    },
    "target": {
      "node": "bee01415-8159-1405-3d1b-c6df13223a8f",
      "port": "toLow"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8268b121-2fc4-ee31-f792-711ba39e55c7",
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
        "x": 473.046875,
        "y": 239.9999998
      },
      {
        "x": 473.046875,
        "y": 140.0000002
      },
      {
        "x": 533.068359375,
        "y": 140.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "a0c3570d-59d0-d593-5ee7-483ad807f352",
      "port": "value"
    },
    "target": {
      "node": "bee01415-8159-1405-3d1b-c6df13223a8f",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "426234b4-e4ef-14c4-3924-d6acf7e36e9c",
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
        "x": 1014.427734375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "a0c3570d-59d0-d593-5ee7-483ad807f352",
      "port": "value"
    },
    "target": {
      "node": "be729471-bf2d-6efa-7b57-44794faf0f83",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "70f89ff9-e98d-bb73-a1ca-13adcfdea1b2",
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
        "x": 633.068359375,
        "y": 140.0000002
      },
      {
        "x": 657.568359375,
        "y": 140.0000002
      },
      {
        "x": 657.568359375,
        "y": 251.9999998
      },
      {
        "x": 682.068359375,
        "y": 251.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "bee01415-8159-1405-3d1b-c6df13223a8f",
      "port": "result"
    },
    "target": {
      "node": "8bf9111b-8437-e5f8-c171-3496a2f51ba7",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "35a27f48-4f33-4bd6-e1d2-e5f6e6651a55",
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
        "x": 633.068359375,
        "y": 140.0000002
      },
      {
        "x": 994.107421875,
        "y": 140.0000002
      },
      {
        "x": 994.107421875,
        "y": 239.9999998
      },
      {
        "x": 1355.146484375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "bee01415-8159-1405-3d1b-c6df13223a8f",
      "port": "result"
    },
    "target": {
      "node": "c2ee713e-738d-f08b-b023-6545c3876596",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "046430ac-9ce9-c03a-a1a2-e70db3c8bb64",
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
        "x": 1677.65400390625,
        "y": 312
      },
      {
        "x": 1688.474619140625,
        "y": 312
      },
      {
        "x": 1688.474619140625,
        "y": 304.5
      },
      {
        "x": 1699.295234375,
        "y": 304.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f8fc1ced-0cf2-080c-fbac-18f5637d3f3e",
      "port": "out1"
    },
    "target": {
      "node": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "48055407-aef4-27b1-577f-7be3b1005a1e",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "9af0c846-7bcd-6b41-6073-3ab346d34a49",
      "targetPortName": "9af0c846-7bcd-6b41-6073-3ab346d34a49-in0"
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
      "node": "c4c10b64-7ca5-56a5-bd10-ad96cb6243a1",
      "port": "errorOut"
    },
    "target": {
      "node": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
      "port": "9af0c846-7bcd-6b41-6073-3ab346d34a49-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c31c3b35-dfb7-c352-86e0-bac7ddf6b165",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "9af0c846-7bcd-6b41-6073-3ab346d34a49",
      "sourcePortName": "9af0c846-7bcd-6b41-6073-3ab346d34a49-out0"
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
      "node": "fa50e024-7a8f-3a64-0be0-4b4f28abe721",
      "port": "9af0c846-7bcd-6b41-6073-3ab346d34a49-out0"
    },
    "target": {
      "node": "a0c3570d-59d0-d593-5ee7-483ad807f352",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "36f40745-6ba2-63e5-88c9-a40ce8c32f1d",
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
        "x": 782.068359375,
        "y": 263.9999998
      },
      {
        "x": 870.427734375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8bf9111b-8437-e5f8-c171-3496a2f51ba7",
      "port": "errorOut"
    },
    "target": {
      "node": "34f25536-2348-d474-09cf-3df4cbcc9ef2",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e538ba51-1781-3164-b582-1143d4fa0f6a",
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
        "x": 1114.427734375,
        "y": 263.9999998
      },
      {
        "x": 1211.146484375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "be729471-bf2d-6efa-7b57-44794faf0f83",
      "port": "errorOut"
    },
    "target": {
      "node": "7ff71c94-806e-724d-f6c6-3dc88f66b590",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c909e495-f64c-35cc-b717-e91be23ad198",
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
        "x": 1455.146484375,
        "y": 263.9999998
      },
      {
        "x": 1504.146484375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c2ee713e-738d-f08b-b023-6545c3876596",
      "port": "errorOut"
    },
    "target": {
      "node": "d231b758-2164-c7d2-b86d-c3827fd90d0b",
      "port": "error_in"
    }
  }
],

    setPersistentAttributes: function(memento){
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);
    },

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAQAElEQVR4AeydB5AUxRrHvz2CByKgBKWQpAgFKDkUoFSRkSCIeqCIHoi8AimfCDwPFClAQRAVJNUrFQ+QEhBRBJFoQcEjZ4WyQDIYCpCcw737NTfL3N7u3e3d7G7vbF9dT3d/Heff/+04801civkzCIQQgTgxfwaBECJgCBZCcE3WIoZghgUhRcAQLKTwmswNwQwHQoqAIVhI4Q1h5lGSda4IVqtWLTHG/Rjkhsu5IlhuCjZpYwMBRwi2fft2McZ9GDjxE3CEYE5UxOThTgQMwdzZrtrclSGYNk3hzooYgmVoVyNwEgFDMCfRNHllQMAQLAMkRuAkAoZgTqJp8sqAgCFYBkiMwEkEtCXYRx99JAUKFMjSVKpUSf766y8nMYloXj/++KO6Z+yIVsShwrUlmHV/nHX27NlTApmEhASJj4+3ohtbMwTCSbAc3fozzzwjkydPDmjee+89KVq0aI7yNolCj4D2BAs9BKaEUCLgGoJdv35dunXrpuYvn332WTrMvv/+e7n77rtVOPEIPHfunLz99tvy0EMPqTTM94oXLy59+/aVv//+myjKcIhfrFgxIY+pU6d645cqVUomTJggV69elaVLl0qNGjVUPvfdd5+MGjVKrHLIhPkU+c+dO1cGDRokhQsXVnFJQ74pKSlEy9QcP35c1c1KS/nvvPOOXLx4MdN0kQ50DcHy5csnI0aMkAceeEA18P79+xW2hw8fliFDhki5cuWUnHgnTpyQVq1ayfjx46VNmzYyY8YMgTx16tSRL7/8UjXk5cuXVXrrMnbsWJV/7969ZdKkSQKRkpKSpHv37tKjRw/p0qWLyqNChQoycuRISU5OtpJ67TfeeEOVRX3I48aNG/L888/Lp59+6o3jz7Ft2zZp0KCBfPXVV/Lqq6+qPNq2bSsshJ577jk5e/asv2RayLQnGL9Sfv2BDL2DheTDDz+sSMSqcty4cXLp0iV5//33BZLRq0Ay4m7cuFF+//13Ic6UKVOERkpMTJRFixZJhw4dZM2aNbJv3z6ies2RI0dUTwWpXnnlFaGXzJs3r5J98803isTkMW/ePLn//vtl8eLFcuXKFW96HPRU1NfKg3IgNQQ7dOgQUTIYiM49YK9cudJLqi+++EJmzpwpq1atkokTJ2ZIp4tAe4JltYosU6ZMOiyfffZZ6dy5s/qVv/nmm+pXT8O3a9fOG699+/Zy8uRJ6dOnj1eGg96NnuLmzZuCQWaZJ554QqpWrWp51VDJMFW3bl2pXr26V84wC9EZuuihvAGpDno/4qc61T+9YL9+/eSPP/6QFStWKJnv5bffflMkYrFjT0u8Fi1aqCeKf/rpJzlz5gwi7Yz2BAPYzFaR9sYFXUjCUFmyZEmZPn26sE/GkISccLuhh9m9e7dYPRAkevfdd+1RvG7mcPRYXkGaA4IXKlQozSfi8XgkT5484u+vfv36GcSVK1eWggULytatWzOEIYB89MTXrl0T5mvfffedWGb58uXqh8D87PTp00QPjclFrtoTLCf3VrZsWWnatKlKWq1aNYFsypN2YQL+ySefKDm9wksvvaTmVffee6+0bNkyLVZ6q0qVKukFaT5I5/F40nyBLYZ45oeBYlAnf2H0YMjnzJkjL7zwQjpDvXfu3Cnnz583PRgghcssWLBAZs+eLTQ+v3b89rKTk5PVnKl27drCfIxfP6vKH374Qa0G7XGdcjOHYm7om9+tW7eEuVmRIkV8g5S/YsWKymaeRR7+zKlTp9RQqSJqdnFdD8aEnmGOoZF5DTZ+5GDPsMgEnB6FVRhDbHzaSQBzpr179xItJMbqjeyZs5iANPXq1bOLve4SJUqoH8qmTZsUEb0BqQ7mXU2aNJHmzZsLJEsVaffvKoIxzLDiYkXG6pMJOzZ+5ITTq0Eo3BcuXEjXIMxpIB/zHRo9XaADHnpOVqNWViw06JlYFDz++OOWOJ3ND6Bhw4by7bffyoYNG7xh9Hpff/21bN68WS0yWDB4AzVyaE8wgH3ttdckM7Nr1y4FKUMhe0VPP/20dOzYUcmw8SMnHIJ17dpVTY5ffvlldQTFcMr8hhUoDUpPxrCpMnDwwt4cKz9r0dKoUSPZsWOHcNz14IMP+i2JBQRbLPnz55fWrVvLgAED1KKkV69ewiqZIbR///5qceE3gwgLtScYO+nTpk2TzMzRo0fVXhdDIb9kduitVSM2fuSEM1Q+9dRTahsjLi5OBg4cKOxr0WNt2bJFxowZo4YkynW6bejBIPzgwYNVuWxzMIx36tQp06JYiFC3F198Ue2/Mbln5dujRw+1vcGiJtMMIhioLcH4pdLo2THscbGJumfPHjl27Fi6/SqwZf8KOeHE83g8Qm914MABIX/2rFgMsFKkV2FVxtBKWvbhmN9QH/yWYUXIfO3zzz+3RMqmx1m2bJlgcCth2oWtjg8//FBYUFDu6tWrheEvLVhZ3Ath2EqQdildurSwKWylxcbPpm5aFC0tbQmmJVqmUkEjYAgWNGQmQTAIGIIFg5aJGzQChmBBQxZ8AuZT/uZVwed0J8Wohbul4chlyuC+E6KXyxBMr/bIVm0g1JyNh+XS1RvK4EaWrcRhjmQIFmbAc1ocx0zr169Xj+jMnzZB4tb9V+KWDpe4DbdXsQt3HM9p1iFN51aChRS0UGYOkdatW6eINHz4cGHPi13+J598Uj0I+fHHH8vNQ5tFTh8RuXFNUvLcpapDb6Ycml0MwSLUIDyWDZE4YfAlEqcWEInHc3755Rf1WDR7aI899piwKZtSta2k1E+UW83/Iyn1ukfoDrJXrCFY9nDKcaxAROJRbYjEgXsgIrG5y7HSkiVLZO3ater0YdiwYZJSobGklHhEJN7/Exii0Z8hmEONEQoicTTEyYLuu/WZQWgIlhk6fsIMkfyAkonIECwAOIZIAYAJUhzzBDNECpIxQUYPmmBB5q9NdEOkyDSF6whmiBQZIgUqVVuCcfSR2VmbIVKgJtVLriXBIBfna+xOXzp7SuYuWiGJg8eJfUMyN/tIblj+60WjwLXRkmDWuVrcmkkSt3KseDYly84ls9SLp/52tnk2nac7ecPZviFpiBS44cMVoiXB6LkUANcvi+TNL3JvWUkpU0e95OCPSCgg4dFjHmNW6cxFGwTitKmJn4rcajZIbrUeJrca/UtSqndWmmwMkSSHf5FJpjXBIgOJKdVJBAzBnETT5JUBAUOwDJCERoAuMF6VQxcZOsJCU4p+uRqChaFN0DWGSine7EbxHe9c8uJsGIqOeBGGYGFqAo8nvYon1AHEAskMwcJAMBTSsVfnWxQkQzGwr9xNfkOw3LdmtnLg5AFNi76RR48erZSZ+Mrd4jcEC2NLMsH3RzJ6MrcOl4ZgYSQYRcUayQzBaPUwm1gimWsIhn7VZs2aKV2lqFzS3TAs+uM1crQx+guLRplrCDZ+/HgJhVbCSDTq/PnzBeXAkSjb6TJdQzCngTH5OYOA1gQL5hb5DhB67oNJo2tcvlSCek9d6xdMvVxDMPSu/vzzz4Ju1Wgw/rYraDjk6JTF7QbjGoJFU2Ow58Vk3rfOkIsVpq88mv2GYGFuvVgiF9AagoFCmEyskQtYDcFAIQwGDTn+hkV05rttWLTDaQhmRyNEbp4HQ02Tb/bMuRISEnzFLvDfuQVDsDtYhNTl8aR/HgxyubnnssA0BLOQCKHN82BvvfWW+kQN30rikzaxQC4gNQQDhTAYPrnHl9EwfJwrDEVqUYQhmBbN4N5KGIK5t221uDOtCebVBb/uv+LZNV+p9kZXPKq+tUDPVCJLBLQkWMG78qqKp+S9S+mCRye85+hWQbV33759BZ3x6I5Hhzwad2bOnCmoBI8B4ilcoumiJcE61CytMPTqgq+fKDXadFM64tEVj874ixcvCpp2UAEO8VAJ7ks8dNBDPHSJqQzNJewIaEmwIR2qSZcG5YSerGCRYpLQvoUkjx4o6IifMWOG0hnPzjg65NElz8cJ/BGPzU2Ixxs99h7PEE/C9qclwbh7SLZ+aCvB4EZmN+iOR4c8OsAM8ezI6OXWlmA5hckQL6fIhSad6wgWCCZDvEDIhFYeMwQLBKMhXiBknJHHPMEsGH1tQzxfRHLmNwQLEjdDvOAAMwQLDq+AsQ3x/ENjCOYfF8ekoSCe5+D/xHNin8iVs47VM1QZGYKFCtks8g1EPHT9o6odfWKBNpA9exarbwfwDYG4tVOyKCmywYZgkcU/Q+no+kdVO7r/7RvIduLlKV9PfTtAfUOAbwmk5sKpR6ql3b8hmHZN4r9CduJ17vlv9e0A9Q2BpgNUAuv8Vnk0uoSeYBrdrFuqwtGZ96z2rrzq3BaZjvdnCKZjq2SjThCKc1oM7mwkiUgUQ7CIwB47hRqCxU5bR+RODcEiAnvsFGoIFjttHZE7NQSLCOxRUagjlYxagvE4dIECBQTTqlUruXDhgiOAWJmkpKQIL8my4VmmTBlVDmXxPkC9evVkwoQJ8s8//1jRHbcpf9WqVRLtCoGjlmCOt6gtQ14SSUhIkCZNmsi8efPk5MmT3lCU8/7666+SlJQk5cuXl8mTJwvKTbwRHHAcP35cunbtqt6eOnjwoAM5Ri4LQzAf7GlcdKQuWrTIJySj9/r16zJw4EBB5SXujDFyJuGICLXsOUutVypDMFt73LhxQ8aMGSPbtm3zSqtWrSqQDRXply9fFt69nDp1qhQuXNgbZ+LEiRJL34D03ng2HK4jGASoVKmSmjMVK1ZMkWXt2rXCRxqYPzGPqly5snpL3LfX2bp1q0yfPt0LW9OmTQXFwiguiY+PV/IiRYpIYmKiIlTRokWVjGGTdzPPnr3z+ExWc0R/4ZCU+s2aNUvlywU3Mu6Je0MWTcZ1BLODf+3aNeGxl5YtWwoqByAC4UeOHJHevXsL71TSayHDLF68WEiDO3/+/Oo9TAiF39fUrVtXUMNkydFsvXv3bstr7DQEXE0wyLNx48a0W81oMYHnC7SEXLlyRXbt2oVTGQjE8Kg8AS6NGzeWe+65R4VS1pYtW5Q7q0sshbuaYDQkHzQYMWKEWgmyGkS3BXIM86r9+/fjFIbLc+fOKTeXChUqeMmD358pWbKkWMMk4YcPH8bKsWnXrp0wz+vWrZs3D9zI9u7dKzyy4w2IEofrCcZQyEqP+RemX79+wtOkvu2DroujR4/6ioPy2+dgQSV0cWTXE6xatWri8dzRj8qEmfmVb5vGp07iS5Qo4SsOyh9ovhZUJi6L7HqClSpVKltNli9fPrEThA3O8+fPZ5r2zz//lFOnTnnjlCtXzus2jtsIxN22zJXhkyMgCwkm7PZJvyW322wrXLp0SYlQ7svCQHmycXF69z8bRUYkiiGYDfa2bduKNXyyXTFy5MiA36CEgBwTWcn5ACrDseW328eOHROLiMiZtLM3h9vtxl0Ey2Vr1a5dW7p06eLNZfXq1YJesQULFgjbGARwwD1u3Di1cXvmzBlEao73+uuvrJFcyAAAAf5JREFUpxtiK1asqMK4MNwmJyerlSqLibFjx8ry5csJytKwsmWFy3Adjb2eIZitiZmHcQ4I0SzxgQMH1MEz36JkgVC6dGkZOnSoIouk/fXq1Us6duyY5rttlS1bVgoWLHjbk3olX46XihcvLh988EGqJPA/9bBCFy5cqI6lyqcerGc1ZFtpdLINwXxaAwLNnz9f+P6kT1AGL0Tg+0Mc++C2R3j00UcVMSXAX4cOHdRxlr9gjrX8yaNRZgjmp9XYJ5s9e7Y6x6R3sq9E2biFPDynxeZn//79xZdcZImMoRTyWelJy0u1DI9JSUlqaCWur+nUqZNSeGxPV7NmTSlUqJBvVO39UUswzhGZLGOWLVvmBZ/dbhoeOYbdcXsrZBVuxfV4PFKlShXhSQmGSfLCMIfiQUTOOMnLiu/PZkjl5MBKT1oOz5nXMQyzxUGe9vqTD+Ts06eP2NOtXLlSHnnkEYKjykQtwaIK5RiurCFYDDd+OG49mwQLR1VMGW5EwBDMja2q0T0ZgmnUGG6siiGYG1tVo3syBNOoMdxYFUMwN7aqRvfkCMF4ksCYWqIjBrmpkxM8dYRgTlTE5OFOBHJFMF7VMma7uB2D3FA/VwTLTcEmbWwgYAgWG+0csbs0BIsY9LFRsCFYbLRzxO7SECyn0Jt02ULAECxbMJlIOUXg/wAAAP//9eTEOQAAAAZJREFUAwAVG+qDEfZJrgAAAABJRU5ErkJggg==",

});
