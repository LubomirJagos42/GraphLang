/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Interrupts.InterruptCounter - same program as official Arduino example attachInterrupt() reference.
 *  Counts FALLING edges on pin 2 in interrupt handler created by attachInterrupt node and prints count every 500 ms.
 *  Wiring: Push button between pin 2 and GND (internal pull-up). Uno/Nano interrupt pins are 2 and 3.
 *  Expected: Serial Monitor 9600 baud prints interrupts: N, N grows with every press (bouncing button can add more than 1).
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Interrupts.InterruptCounter = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Interrupts.InterruptCounter",

    docString: "<b>InterruptCounter</b> - Arduino example (attachInterrupt() reference)<br/>Counts FALLING edges on pin 2 in interrupt handler created by attachInterrupt node and prints count every 500 ms.<ul><li><i>Wiring:</i> Push button between pin 2 and GND (internal pull-up). Uno/Nano interrupt pins are 2 and 3.</li><li><i>Expected:</i> Serial Monitor 9600 baud prints interrupts: N, N grows with every press (bouncing button can add more than 1).</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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
        shape = this.canvas.paper.path('M20,15L10,31L18,31L14,43L30,25L22,25L26,15Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F3EC24","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'123');
        shape.attr({"x":43,"y":33,"text-anchor":"middle","text":"123","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Interrupt');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Interrupt","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "2fde871e-430d-2a34-6768-56ccdef91d33",
    "x": 862.490234375,
    "y": 30,
    "width": 775.70703125,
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
        "id": "1326f3a7-ea12-23cb-ac17-34e0abd4f1bd",
        "x": 353.83984375,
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
        "id": "e3911415-80ea-a1f4-12c1-2f634b706535",
        "x": -15,
        "y": 146.32738095238093,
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
            "id": "e3911415-80ea-a1f4-12c1-2f634b706535-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "volatile unsigned long*",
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
            "name": "e3911415-80ea-a1f4-12c1-2f634b706535-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "e3911415-80ea-a1f4-12c1-2f634b706535-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "volatile unsigned long*",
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
            "name": "e3911415-80ea-a1f4-12c1-2f634b706535-out0",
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
        "locatorY": 47.976190476190474
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246",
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
            "id": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246-in0",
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
            "name": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246-out0",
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
            "name": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246-out0",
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
    "id": "4b2e9687-e777-35b1-d579-abea54133d67",
    "x": 1563.197265625,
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
    "composite": "2fde871e-430d-2a34-6768-56ccdef91d33",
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
    "id": "234a7550-70b2-f86c-7369-95e38af2d755",
    "x": 1383.849609375,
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
    "composite": "2fde871e-430d-2a34-6768-56ccdef91d33",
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
    "id": "e0644cdc-be5f-2515-f08b-ec4c10affd7f",
    "x": 1428.197265625,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "2fde871e-430d-2a34-6768-56ccdef91d33",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "5804133e-ff23-4864-6c43-c1ae007b528b",
    "x": 1265.849609375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "2fde871e-430d-2a34-6768-56ccdef91d33",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "13978623-c416-d179-b7b0-d174f20c0ae0",
    "x": 1044.490234375,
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
    "composite": "2fde871e-430d-2a34-6768-56ccdef91d33",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "interrupts: ",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "eb2e2042-d3fa-d8e0-61c0-44937f52718c",
    "x": 1121.849609375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "2fde871e-430d-2a34-6768-56ccdef91d33",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Interrupts.readCounter",
    "id": "753ccb72-e227-f002-76d2-8e318e8bb305",
    "x": 926.490234375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Interrupts_readCounter",
    "composite": "2fde871e-430d-2a34-6768-56ccdef91d33",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.begin",
    "id": "b1a15deb-a93e-5676-91f3-c559a4792ac9",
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
    "id": "5252953d-09e5-beab-c4f7-536a2f9a11f7",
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
    "id": "39bd92e3-8633-2ca1-c279-0f6acaf20e2d",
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
    "id": "d113daab-adda-50ce-0c98-1b97b74f183a",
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
    "id": "67780945-9fda-3280-d37f-32b92917c7cc",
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
    "type": "HwArduino.Interrupts.attachInterrupt",
    "id": "e6969b42-947e-2e79-60c4-6981a2ed4337",
    "x": 722.490234375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Interrupts_attachInterrupt",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "2cbc5dc0-9308-d15e-168a-2a8f0608976e",
    "x": 691.490234375,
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
    "type": "HwArduino.IO.Constants.InterruptMode",
    "id": "7eacb83d-feaf-4134-20c7-98ea8b100e05",
    "x": 569.771484375,
    "y": 239.9999998,
    "width": 53.11328125,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "nodeLabel": "externDefinedValue",
      "sourceFigureId": null,
      "optionEditorValues": [
        {
          "value": "CHANGE",
          "name": ""
        },
        {
          "value": "RISING",
          "name": ""
        },
        {
          "value": "FALLING",
          "name": ""
        },
        {
          "value": "LOW",
          "name": ""
        },
        {
          "value": "HIGH",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Constants_InterruptMode",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "FALLING",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "e3911415-80ea-a1f4-12c1-2f634b706535",
    "x": -15,
    "y": 146.32738095238093,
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
        "id": "e3911415-80ea-a1f4-12c1-2f634b706535-in0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "volatile unsigned long*",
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
        "name": "e3911415-80ea-a1f4-12c1-2f634b706535-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "e3911415-80ea-a1f4-12c1-2f634b706535-out0",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "volatile unsigned long*",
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
        "name": "e3911415-80ea-a1f4-12c1-2f634b706535-out0",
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
    "id": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246",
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
        "id": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246-in0",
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
        "name": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246-out0",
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
        "name": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246-out0",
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
    "id": "b7d2518c-8609-6f09-aa0e-4a98795dd00d",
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
        "x": 1221.849609375,
        "y": 263.9999998
      },
      {
        "x": 1265.849609375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "eb2e2042-d3fa-d8e0-61c0-44937f52718c",
      "port": "errorOut"
    },
    "target": {
      "node": "5804133e-ff23-4864-6c43-c1ae007b528b",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b8cd72f0-c87a-1519-a439-57c941b4ca8c",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246",
      "sourcePortName": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 877.490234375,
        "y": 263
      },
      {
        "x": 901.990234375,
        "y": 263
      },
      {
        "x": 901.990234375,
        "y": 263.9999998
      },
      {
        "x": 926.490234375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "2fde871e-430d-2a34-6768-56ccdef91d33",
      "port": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246-out0"
    },
    "target": {
      "node": "753ccb72-e227-f002-76d2-8e318e8bb305",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "94592256-7d36-271e-03b3-f09d36871f31",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246",
      "targetPortName": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 822.490234375,
        "y": 263.9999998
      },
      {
        "x": 834.990234375,
        "y": 263.9999998
      },
      {
        "x": 834.990234375,
        "y": 263
      },
      {
        "x": 847.490234375,
        "y": 263
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e6969b42-947e-2e79-60c4-6981a2ed4337",
      "port": "errorOut"
    },
    "target": {
      "node": "2fde871e-430d-2a34-6768-56ccdef91d33",
      "port": "6ac46d5f-2ba8-e65e-49c6-518da4b8d246-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f4295421-f004-8161-712d-1fa5e554dfec",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "e3911415-80ea-a1f4-12c1-2f634b706535",
      "targetPortName": "e3911415-80ea-a1f4-12c1-2f634b706535-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 822.490234375,
        "y": 239.9999998
      },
      {
        "x": 834.990234375,
        "y": 239.9999998
      },
      {
        "x": 834.990234375,
        "y": 183.82738095238093
      },
      {
        "x": 847.490234375,
        "y": 183.82738095238093
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e6969b42-947e-2e79-60c4-6981a2ed4337",
      "port": "counter"
    },
    "target": {
      "node": "2fde871e-430d-2a34-6768-56ccdef91d33",
      "port": "e3911415-80ea-a1f4-12c1-2f634b706535-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "bb9262da-d724-5153-9532-159caed6a9e0",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "e3911415-80ea-a1f4-12c1-2f634b706535",
      "sourcePortName": "e3911415-80ea-a1f4-12c1-2f634b706535-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 877.490234375,
        "y": 183.82738095238093
      },
      {
        "x": 901.990234375,
        "y": 183.82738095238093
      },
      {
        "x": 901.990234375,
        "y": 239.9999998
      },
      {
        "x": 926.490234375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "2fde871e-430d-2a34-6768-56ccdef91d33",
      "port": "e3911415-80ea-a1f4-12c1-2f634b706535-out0"
    },
    "target": {
      "node": "753ccb72-e227-f002-76d2-8e318e8bb305",
      "port": "counter"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e466fa95-0f70-48eb-8c9b-96aeeb69297a",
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
        "x": 722.490234375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "39bd92e3-8633-2ca1-c279-0f6acaf20e2d",
      "port": "errorOut"
    },
    "target": {
      "node": "e6969b42-947e-2e79-60c4-6981a2ed4337",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1115ae1e-d482-20cd-bb76-83b898c293c0",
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
        "x": 1601.70478515625,
        "y": 312
      },
      {
        "x": 1616.072490234375,
        "y": 312
      },
      {
        "x": 1616.072490234375,
        "y": 304.5
      },
      {
        "x": 1630.4401953125,
        "y": 304.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "4b2e9687-e777-35b1-d579-abea54133d67",
      "port": "out1"
    },
    "target": {
      "node": "2fde871e-430d-2a34-6768-56ccdef91d33",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "73c6959c-7f72-de9a-2e34-cae25c632848",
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
        "x": 1026.490234375,
        "y": 239.9999998
      },
      {
        "x": 1265.849609375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "753ccb72-e227-f002-76d2-8e318e8bb305",
      "port": "count"
    },
    "target": {
      "node": "5804133e-ff23-4864-6c43-c1ae007b528b",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "072bc3e9-5ef9-819d-e031-9b8216080b2d",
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
        "x": 629.3470195714787,
        "y": 250.6004333695055
      },
      {
        "x": 675.9186269732393,
        "y": 250.6004333695055
      },
      {
        "x": 675.9186269732393,
        "y": 251.9999998
      },
      {
        "x": 722.490234375,
        "y": 251.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7eacb83d-feaf-4134-20c7-98ea8b100e05",
      "port": "out1"
    },
    "target": {
      "node": "e6969b42-947e-2e79-60c4-6981a2ed4337",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7ea9fd9e-bc0c-8773-8e46-67772a9342ef",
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
      "node": "67780945-9fda-3280-d37f-32b92917c7cc",
      "port": "out1"
    },
    "target": {
      "node": "39bd92e3-8633-2ca1-c279-0f6acaf20e2d",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b9b42960-ada8-d80f-c078-6d43720aa2eb",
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
      "node": "5252953d-09e5-beab-c4f7-536a2f9a11f7",
      "port": "out1"
    },
    "target": {
      "node": "b1a15deb-a93e-5676-91f3-c559a4792ac9",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "07c87463-21fe-8c45-c94f-0dad305d89e4",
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
      "node": "d113daab-adda-50ce-0c98-1b97b74f183a",
      "port": "out1"
    },
    "target": {
      "node": "39bd92e3-8633-2ca1-c279-0f6acaf20e2d",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ce24c88b-a17f-4d2a-5cef-35e95ab85ae8",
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
        "x": 709.340234375,
        "y": 239.9999998
      },
      {
        "x": 722.490234375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "2cbc5dc0-9308-d15e-168a-2a8f0608976e",
      "port": "out1"
    },
    "target": {
      "node": "e6969b42-947e-2e79-60c4-6981a2ed4337",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f8f6d797-b6a1-3676-734d-6f1f1a7b0619",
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
        "x": 1111.017578125,
        "y": 239.9999998
      },
      {
        "x": 1121.849609375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "13978623-c416-d179-b7b0-d174f20c0ae0",
      "port": "out1"
    },
    "target": {
      "node": "eb2e2042-d3fa-d8e0-61c0-44937f52718c",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "074ab797-126a-da90-21e0-15f7b7d51ba6",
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
        "x": 1415.7146484375,
        "y": 239.9999998
      },
      {
        "x": 1428.197265625,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "234a7550-70b2-f86c-7369-95e38af2d755",
      "port": "out1"
    },
    "target": {
      "node": "e0644cdc-be5f-2515-f08b-ec4c10affd7f",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "54769c03-6f70-1987-5ef4-53768ff68757",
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
      "node": "b1a15deb-a93e-5676-91f3-c559a4792ac9",
      "port": "errorOut"
    },
    "target": {
      "node": "39bd92e3-8633-2ca1-c279-0f6acaf20e2d",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "02319ac2-9c23-fa54-6a8f-f496e8101567",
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
        "x": 1026.490234375,
        "y": 263.9999998
      },
      {
        "x": 1121.849609375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "753ccb72-e227-f002-76d2-8e318e8bb305",
      "port": "errorOut"
    },
    "target": {
      "node": "eb2e2042-d3fa-d8e0-61c0-44937f52718c",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e933abd3-f408-d4f7-aaba-f213c18dec6d",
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
        "x": 1365.849609375,
        "y": 263.9999998
      },
      {
        "x": 1428.197265625,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5804133e-ff23-4864-6c43-c1ae007b528b",
      "port": "errorOut"
    },
    "target": {
      "node": "e0644cdc-be5f-2515-f08b-ec4c10affd7f",
      "port": "error_in"
    }
  }
],

    setPersistentAttributes: function(memento){
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);
    },

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAQAElEQVR4AeydB5QUxRaG77BBUERRVMxiAIFnwJyQR1REFBMKCAIqHtDjMaGAqIjhgYqCGUFdzCjKgoKC+EhPxQAIHgQFARUUBMlxCfvmq50aemdndlLPTvVM7dnbXV3hVvetf6pu3a6+VanY/lkJpFAClcT+WQmkUAIWYCkUrmUtYgFmUZBSCViApVS8lrkFmMVASiVgAZZS8aaQuUdYJwWwBg0aiKXMl0EyWE4KYMlUbMtmhwRcAdjs2bPFUubJwI2fgCsAc+NGLI/MlIAFWGa2qzFPZQFmTFNk5o1YgJVpVxvhpgQswNyUpuVVRgIWYGVEYiPclIAFmJvStLzKSMACrIxIbISbEjAWYIMGDZIqVapEpdq1a8uKFSvclElaeY0bN049M+e03ohLlRsLMP18vOvs2rWrRKK2bdtK5cqVdXZ7NkwCFQmwhB79qquukhdeeCEiPfroo7L//vsnxNsWSr0EjAdY6kVga0ilBDIGYDt27JAOHToo/WXYsGGlZFZYWCj77LOPSicfiRs2bJD7779fjj32WFUGfa9GjRrSo0cPWblyJVkU8RL/wAMPFHi89NJLwfyHHnqoDBkyRLZv3y4TJkyQU045RfE54IAD5PHHHxddD0zQp+D//vvvS8+ePaVatWoqL2XgW1xcTLZyafny5eredFnq79u3r2zevLncculOzBiA5eXlSf/+/aVmzZqqgX/99Vcl299++0369OkjRx99tIon36pVq6RFixYyePBgufjii+WNN94QwHP66afL66+/rhpy69atqrw+PPHEE4p/t27d5PnnnxeA1KtXL+nYsaN06dJFrr32WsWjVq1a8sgjj0hBQYEuGjzfcccdqi7uBx47d+6Udu3aybPPPhvMEy4wa9YsOfvss+Wtt96Sm2++WfG45JJLhInQNddcI+vXrw9XzIg44wHGr5RffySid9CSPO644xSImFU+9dRTsmXLFnnssccEkNGrADLyfvPNN7Jo0SIhz4svvig0UufOneWTTz6R1q1by/Tp02XhwoVkDdLvv/+ueipAdeONNwq9ZG5uror74IMPFIjhMWrUKDnkkENk/Pjxsm3btmB5AvRU3K/mQT2AGoAtXbqULGUIoPMMnL/44osgqF599VV58803ZcqUKfLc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",

});
