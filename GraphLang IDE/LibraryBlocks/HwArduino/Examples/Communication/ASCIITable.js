/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Communication.ASCIITable - same program as official Arduino example 04.Communication/ASCIITable.
 *  Prints table of characters 33..126 with their decimal, hexadecimal, octal and binary values.
 *  Wiring: No wiring needed, only USB cable.
 *  Expected: Serial Monitor 9600 baud prints lines like: !, dec: 33, hex: 21, oct: 41, bin: 100001 (once after reset).
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Communication.ASCIITable = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Communication.ASCIITable",

    docString: "<b>ASCIITable</b> - Arduino example (04.Communication/ASCIITable)<br/>Prints table of characters 33..126 with their decimal, hexadecimal, octal and binary values.<ul><li><i>Wiring:</i> No wiring needed, only USB cable.</li><li><i>Expected:</i> Serial Monitor 9600 baud prints lines like: !, dec: 33, hex: 21, oct: 41, bin: 100001 (once after reset).</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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
        shape = this.canvas.paper.path('M8,17L52,17L52,41L8,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'0x41');
        shape.attr({"x":30,"y":30,"text-anchor":"middle","text":"0x41","font-size":11,"stroke":"none","fill":"#7CFC00","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'ASCII');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"ASCII","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.ForLoop",
    "id": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "x": 552.208984375,
    "y": 90,
    "width": 1840.109375,
    "height": 241.9999998,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isLoop": true
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_ForLoop",
    "bgColor": "#F0F0F0",
    "color": "#0000FF",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "ff0036bc-6454-f980-fa3a-2cd535367df5",
        "x": 892.5439453125,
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
        "id": "a120bd38-03f6-4644-48de-a5c0206415f5",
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
            "id": "a120bd38-03f6-4644-48de-a5c0206415f5-in0",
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
            "name": "a120bd38-03f6-4644-48de-a5c0206415f5-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "a120bd38-03f6-4644-48de-a5c0206415f5-out0",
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
            "name": "a120bd38-03f6-4644-48de-a5c0206415f5-out0",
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
    "id": "9ededa3e-dd8a-0fa1-ff83-45966c6214d6",
    "x": 2228.318359375,
    "y": 249.4999998,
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
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "8f06b675-013b-c8e0-755f-a07d6265b279",
    "x": 2252.318359375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.Constants.PrintFormat",
    "id": "085bfb6e-6730-7690-94a2-cccdd17c40f7",
    "x": 2066.302734375,
    "y": 259.9999998,
    "width": 31.8916015625,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "nodeLabel": "externDefinedValue",
      "sourceFigureId": null,
      "optionEditorValues": [
        {
          "value": "DEC",
          "name": ""
        },
        {
          "value": "HEX",
          "name": ""
        },
        {
          "value": "OCT",
          "name": ""
        },
        {
          "value": "BIN",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_Constants_PrintFormat",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "BIN",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "a1539a45-0195-a092-45d2-c10e5164a43e",
    "x": 2110.318359375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "84caa432-5023-def6-e5b6-9ff0e473caf0",
    "x": 1892.287109375,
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
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": ", bin: ",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "ef9c6178-2c73-5b17-28f0-c3e48f2a9c27",
    "x": 1942.302734375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.Constants.PrintFormat",
    "id": "edf9197d-b970-f354-cf6e-b91007b861ea",
    "x": 1724.287109375,
    "y": 259.9999998,
    "width": 31.8916015625,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "nodeLabel": "externDefinedValue",
      "sourceFigureId": null,
      "optionEditorValues": [
        {
          "value": "DEC",
          "name": ""
        },
        {
          "value": "HEX",
          "name": ""
        },
        {
          "value": "OCT",
          "name": ""
        },
        {
          "value": "BIN",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_Constants_PrintFormat",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "OCT",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "09f7f22a-a1e3-a023-5f3d-9428fda8fd7b",
    "x": 1774.287109375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "23501e83-42f2-00b8-6f33-9de414275bc1",
    "x": 1550.271484375,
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
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": ", oct: ",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "f609ac32-cac0-c8c1-6ba5-0e2dff5a631d",
    "x": 1600.287109375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.Constants.PrintFormat",
    "id": "50656e69-9035-dd29-377a-0d04a2598a48",
    "x": 1382.6015625,
    "y": 259.9999998,
    "width": 31.8916015625,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "nodeLabel": "externDefinedValue",
      "sourceFigureId": null,
      "optionEditorValues": [
        {
          "value": "DEC",
          "name": ""
        },
        {
          "value": "HEX",
          "name": ""
        },
        {
          "value": "OCT",
          "name": ""
        },
        {
          "value": "BIN",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_Constants_PrintFormat",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "HEX",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "2d4246a5-76eb-6ffa-43fe-c7f4613654ca",
    "x": 1432.271484375,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "7189934b-6980-06ce-059c-7c1c650106b5",
    "x": 1205.2421875,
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
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": ", hex: ",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "b152bfc3-b4ec-cef9-d626-835a85c3b527",
    "x": 1258.6015625,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "3a373466-0ab2-a49f-c37b-be1b56ba78b0",
    "x": 1087.2421875,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "7046a36e-0c4a-f997-1c0b-97247d4fe5fe",
    "x": 889.8828125,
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
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": ", dec: ",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "12237ca5-6f28-5647-e0d7-35c491510556",
    "x": 943.2421875,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.write",
    "id": "7c303b61-fbd9-4165-c0c2-228a097fa39d",
    "x": 771.8828125,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_write",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "6c92205d-bb96-57f6-8b97-f8ca39a73ec1",
    "x": 610.208984375,
    "y": 164.0000002,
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
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "33",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Math.Basic.Add",
    "id": "fa2f3292-b5b7-5d36-386f-7c6c4b4bb589",
    "x": 647.8828125,
    "y": 130,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Add",
    "composite": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.begin",
    "id": "3fafdc67-d38e-4666-511b-a84629b1629e",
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
    "id": "68faeca3-3242-bfd1-1d17-2ee7a8f78770",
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
    "type": "HwArduino.Serial.println",
    "id": "892efb20-babf-36cd-a271-2e8696bfe4fc",
    "x": 388.53515625,
    "y": 240,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "c81edfa7-50e2-5dec-42be-4da484ca3f5f",
    "x": 207.021484375,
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
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "ASCII Table ~ Character Map",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "86bf1c96-af25-fba0-a81d-bab6fdd706c9",
    "x": 514.53515625,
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
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "94",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "a120bd38-03f6-4644-48de-a5c0206415f5",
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
        "id": "a120bd38-03f6-4644-48de-a5c0206415f5-in0",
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
        "name": "a120bd38-03f6-4644-48de-a5c0206415f5-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "a120bd38-03f6-4644-48de-a5c0206415f5-out0",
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
        "name": "a120bd38-03f6-4644-48de-a5c0206415f5-out0",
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
    "id": "ebfcadfd-7167-e899-bb9c-7e085af01fe7",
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
        "x": 2042.302734375,
        "y": 283.9999998
      },
      {
        "x": 2110.318359375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "ef9c6178-2c73-5b17-28f0-c3e48f2a9c27",
      "port": "errorOut"
    },
    "target": {
      "node": "a1539a45-0195-a092-45d2-c10e5164a43e",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6d0cd3b0-7b92-352c-12c8-847bc56eab80",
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
        "x": 1700.287109375,
        "y": 283.9999998
      },
      {
        "x": 1774.287109375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f609ac32-cac0-c8c1-6ba5-0e2dff5a631d",
      "port": "errorOut"
    },
    "target": {
      "node": "09f7f22a-a1e3-a023-5f3d-9428fda8fd7b",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "23b1a816-cf7e-5aa5-39e8-c4443d948062",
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
        "x": 1358.6015625,
        "y": 283.9999998
      },
      {
        "x": 1432.271484375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b152bfc3-b4ec-cef9-d626-835a85c3b527",
      "port": "errorOut"
    },
    "target": {
      "node": "2d4246a5-76eb-6ffa-43fe-c7f4613654ca",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2ac95390-e537-0511-47a1-6742b7a36735",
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
        "x": 1043.2421875,
        "y": 283.9999998
      },
      {
        "x": 1087.2421875,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "12237ca5-6f28-5647-e0d7-35c491510556",
      "port": "errorOut"
    },
    "target": {
      "node": "3a373466-0ab2-a49f-c37b-be1b56ba78b0",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2d20ef36-a2a5-e90c-5cbf-c28c97661682",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "a120bd38-03f6-4644-48de-a5c0206415f5",
      "sourcePortName": "a120bd38-03f6-4644-48de-a5c0206415f5-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 567.208984375,
        "y": 283
      },
      {
        "x": 669.5458984375,
        "y": 283
      },
      {
        "x": 669.5458984375,
        "y": 283.9999998
      },
      {
        "x": 771.8828125,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
      "port": "a120bd38-03f6-4644-48de-a5c0206415f5-out0"
    },
    "target": {
      "node": "7c303b61-fbd9-4165-c0c2-228a097fa39d",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "45b3332f-664d-ee35-d2b7-10d47f4c6896",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "a120bd38-03f6-4644-48de-a5c0206415f5",
      "targetPortName": "a120bd38-03f6-4644-48de-a5c0206415f5-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 488.53515625,
        "y": 283.9999998
      },
      {
        "x": 512.8720703125,
        "y": 283.9999998
      },
      {
        "x": 512.8720703125,
        "y": 283
      },
      {
        "x": 537.208984375,
        "y": 283
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "892efb20-babf-36cd-a271-2e8696bfe4fc",
      "port": "errorOut"
    },
    "target": {
      "node": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
      "port": "a120bd38-03f6-4644-48de-a5c0206415f5-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "889e9fa8-b2f5-139c-fc1b-fd5dfde0b9ab",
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
        "x": 388.53515625,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3fafdc67-d38e-4666-511b-a84629b1629e",
      "port": "errorOut"
    },
    "target": {
      "node": "892efb20-babf-36cd-a271-2e8696bfe4fc",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7b746fb2-215d-80db-64ac-5d231d113801",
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
        "x": 539.39267578125,
        "y": 114.19999998
      },
      {
        "x": 539.32821875,
        "y": 114.19999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "86bf1c96-af25-fba0-a81d-bab6fdd706c9",
      "port": "out1"
    },
    "target": {
      "node": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
      "port": "iterationTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7326c994-ce59-9f63-d826-5f6170f425b3",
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
        "x": 589.011171875,
        "y": 114.19999998
      },
      {
        "x": 618.4469921875,
        "y": 114.19999998
      },
      {
        "x": 618.4469921875,
        "y": 143.9999998
      },
      {
        "x": 647.8828125,
        "y": 143.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e00a4b62-174a-aa80-4fa6-8841397ec3b2",
      "port": "iterationTerminalOutput"
    },
    "target": {
      "node": "fa2f3292-b5b7-5d36-386f-7c6c4b4bb589",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6dea7dc3-8d3d-5c4f-508d-e304688e5f94",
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
        "x": 727.8828125,
        "y": 160
      },
      {
        "x": 1419.1005859375,
        "y": 160
      },
      {
        "x": 1419.1005859375,
        "y": 259.9999998
      },
      {
        "x": 2110.318359375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fa2f3292-b5b7-5d36-386f-7c6c4b4bb589",
      "port": "out1"
    },
    "target": {
      "node": "a1539a45-0195-a092-45d2-c10e5164a43e",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "93d2ae92-c35e-569e-98cf-33890d9527df",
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
        "x": 727.8828125,
        "y": 160
      },
      {
        "x": 1251.0849609375,
        "y": 160
      },
      {
        "x": 1251.0849609375,
        "y": 259.9999998
      },
      {
        "x": 1774.287109375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fa2f3292-b5b7-5d36-386f-7c6c4b4bb589",
      "port": "out1"
    },
    "target": {
      "node": "09f7f22a-a1e3-a023-5f3d-9428fda8fd7b",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ad05ca0f-54a8-f677-4017-01cbf876a566",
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
        "x": 727.8828125,
        "y": 160
      },
      {
        "x": 1080.0771484375,
        "y": 160
      },
      {
        "x": 1080.0771484375,
        "y": 259.9999998
      },
      {
        "x": 1432.271484375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fa2f3292-b5b7-5d36-386f-7c6c4b4bb589",
      "port": "out1"
    },
    "target": {
      "node": "2d4246a5-76eb-6ffa-43fe-c7f4613654ca",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b6376484-bf5c-1043-1918-0ff574a29301",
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
        "x": 727.8828125,
        "y": 160
      },
      {
        "x": 907.5625,
        "y": 160
      },
      {
        "x": 907.5625,
        "y": 259.9999998
      },
      {
        "x": 1087.2421875,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fa2f3292-b5b7-5d36-386f-7c6c4b4bb589",
      "port": "out1"
    },
    "target": {
      "node": "3a373466-0ab2-a49f-c37b-be1b56ba78b0",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c730c253-28b9-3cdc-6f64-b6f4d18090f7",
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
        "x": 727.8828125,
        "y": 160
      },
      {
        "x": 749.8828125,
        "y": 160
      },
      {
        "x": 749.8828125,
        "y": 259.9999998
      },
      {
        "x": 771.8828125,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fa2f3292-b5b7-5d36-386f-7c6c4b4bb589",
      "port": "out1"
    },
    "target": {
      "node": "7c303b61-fbd9-4165-c0c2-228a097fa39d",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "fef52ddb-ca7f-486c-340e-dcc766410fbb",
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
        "x": 1930.103515625,
        "y": 259.9999998
      },
      {
        "x": 1942.302734375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "84caa432-5023-def6-e5b6-9ff0e473caf0",
      "port": "out1"
    },
    "target": {
      "node": "ef9c6178-2c73-5b17-28f0-c3e48f2a9c27",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8622f71d-9fa7-7aff-fd80-e9e8bbce7c19",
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
        "x": 1760.4182052140857,
        "y": 270.6004333695055
      },
      {
        "x": 1767.352657294543,
        "y": 270.6004333695055
      },
      {
        "x": 1767.352657294543,
        "y": 271.9999998
      },
      {
        "x": 1774.287109375,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "edf9197d-b970-f354-cf6e-b91007b861ea",
      "port": "out1"
    },
    "target": {
      "node": "09f7f22a-a1e3-a023-5f3d-9428fda8fd7b",
      "port": "format"
    }
  },
  {
    "type": "HoverConnection",
    "id": "246ce3b6-081f-f1d6-b501-7f5d16b0d46a",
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
        "x": 1246.56953125,
        "y": 259.9999998
      },
      {
        "x": 1258.6015625,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7189934b-6980-06ce-059c-7c1c650106b5",
      "port": "out1"
    },
    "target": {
      "node": "b152bfc3-b4ec-cef9-d626-835a85c3b527",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3849adc9-f7ca-42f7-05b8-943ffbcc3e87",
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
        "x": 931.21015625,
        "y": 259.9999998
      },
      {
        "x": 943.2421875,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7046a36e-0c4a-f997-1c0b-97247d4fe5fe",
      "port": "out1"
    },
    "target": {
      "node": "12237ca5-6f28-5647-e0d7-35c491510556",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d35e3f31-53d3-ee86-c231-5c9149f02671",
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
      "node": "68faeca3-3242-bfd1-1d17-2ee7a8f78770",
      "port": "out1"
    },
    "target": {
      "node": "3fafdc67-d38e-4666-511b-a84629b1629e",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "45ad5618-fb26-1d25-0555-558a97930e85",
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
        "x": 382.91083984374995,
        "y": 259.9999998
      },
      {
        "x": 388.53515625,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c81edfa7-50e2-5dec-42be-4da484ca3f5f",
      "port": "out1"
    },
    "target": {
      "node": "892efb20-babf-36cd-a271-2e8696bfe4fc",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f728ca71-2bac-fae4-4469-8d459ee07b7b",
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
        "x": 635.06650390625,
        "y": 176.0000002
      },
      {
        "x": 647.8828125,
        "y": 176.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6c92205d-bb96-57f6-8b97-f8ca39a73ec1",
      "port": "out1"
    },
    "target": {
      "node": "fa2f3292-b5b7-5d36-386f-7c6c4b4bb589",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b967e0de-7744-ddbc-2f44-fac319ed5780",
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
        "x": 1418.4013782177312,
        "y": 270.6004333695055
      },
      {
        "x": 1425.3364312963656,
        "y": 270.6004333695055
      },
      {
        "x": 1425.3364312963656,
        "y": 271.9999998
      },
      {
        "x": 1432.271484375,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "50656e69-9035-dd29-377a-0d04a2598a48",
      "port": "out1"
    },
    "target": {
      "node": "2d4246a5-76eb-6ffa-43fe-c7f4613654ca",
      "port": "format"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0220ed2d-a6b5-19db-a6eb-641b3d9e0963",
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
        "x": 1588.087890625,
        "y": 259.9999998
      },
      {
        "x": 1600.287109375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "23501e83-42f2-00b8-6f33-9de414275bc1",
      "port": "out1"
    },
    "target": {
      "node": "f609ac32-cac0-c8c1-6ba5-0e2dff5a631d",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "de294d52-cfd5-3383-cd42-11c168516af5",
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
        "x": 2096.4276628068073,
        "y": 270.6004333695055
      },
      {
        "x": 2103.3730110909037,
        "y": 270.6004333695055
      },
      {
        "x": 2103.3730110909037,
        "y": 271.9999998
      },
      {
        "x": 2110.318359375,
        "y": 271.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "085bfb6e-6730-7690-94a2-cccdd17c40f7",
      "port": "out1"
    },
    "target": {
      "node": "a1539a45-0195-a092-45d2-c10e5164a43e",
      "port": "format"
    }
  },
  {
    "type": "HoverConnection",
    "id": "144e1595-21ba-658f-0d6e-a69c6aa31e3f",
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
        "x": 2238.818359375,
        "y": 259.9999998
      },
      {
        "x": 2252.318359375,
        "y": 259.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "9ededa3e-dd8a-0fa1-ff83-45966c6214d6",
      "port": "out1"
    },
    "target": {
      "node": "8f06b675-013b-c8e0-755f-a07d6265b279",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5a8c43aa-6226-a3c6-7c02-9534020245b9",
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
        "x": 871.8828125,
        "y": 283.9999998
      },
      {
        "x": 943.2421875,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7c303b61-fbd9-4165-c0c2-228a097fa39d",
      "port": "errorOut"
    },
    "target": {
      "node": "12237ca5-6f28-5647-e0d7-35c491510556",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2af5ad98-5021-08f9-3992-eb49c77ca70c",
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
        "x": 1187.2421875,
        "y": 283.9999998
      },
      {
        "x": 1258.6015625,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3a373466-0ab2-a49f-c37b-be1b56ba78b0",
      "port": "errorOut"
    },
    "target": {
      "node": "b152bfc3-b4ec-cef9-d626-835a85c3b527",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c1705786-8f36-e84f-e3be-7d5c6ab9e6ca",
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
        "x": 1532.271484375,
        "y": 283.9999998
      },
      {
        "x": 1600.287109375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "2d4246a5-76eb-6ffa-43fe-c7f4613654ca",
      "port": "errorOut"
    },
    "target": {
      "node": "f609ac32-cac0-c8c1-6ba5-0e2dff5a631d",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "554a9719-104d-a29c-9168-7267a82735bb",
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
        "x": 1874.287109375,
        "y": 283.9999998
      },
      {
        "x": 1942.302734375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "09f7f22a-a1e3-a023-5f3d-9428fda8fd7b",
      "port": "errorOut"
    },
    "target": {
      "node": "ef9c6178-2c73-5b17-28f0-c3e48f2a9c27",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9d6144b9-bd3c-52d2-81da-7cdaa6389308",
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
        "x": 2210.318359375,
        "y": 283.9999998
      },
      {
        "x": 2252.318359375,
        "y": 283.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "a1539a45-0195-a092-45d2-c10e5164a43e",
      "port": "errorOut"
    },
    "target": {
      "node": "8f06b675-013b-c8e0-755f-a07d6265b279",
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
