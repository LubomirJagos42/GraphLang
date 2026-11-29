/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Basics.Blink - same program as official Arduino example 01.Basics/Blink.
 *  Turns LED on for one second, then off for one second, repeatedly.
 *  Wiring: No wiring needed, uses on board LED (LED_BUILTIN). External LED: pin 13 -> 220 ohm -> LED anode, LED cathode -> GND.
 *  Expected: On board LED blinks with period 2 s.
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Basics.Blink = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Basics.Blink",

    docString: "<b>Blink</b> - Arduino example (01.Basics/Blink)<br/>Turns LED on for one second, then off for one second, repeatedly.<ul><li><i>Wiring:</i> No wiring needed, uses on board LED (LED_BUILTIN). External LED: pin 13 -> 220 ohm -> LED anode, LED cathode -> GND.</li><li><i>Expected:</i> On board LED blinks with period 2 s.</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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
        shape = this.canvas.paper.path('M26,33L26,42');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M34,33L34,42');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M22,33L38,33L38,25L22,25Z');
        shape.attr({"stroke":"#A01010","stroke-width":1,"fill":"#E03030","opacity":1});
        shape.data("name","Rectangle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":8,"ry":8,"cx":30,"cy":24,"stroke":"#A01010","stroke-width":1,"fill":"#E03030","opacity":1});
        shape.data("name","Circle");
        // Line
        shape = this.canvas.paper.path('M40,16L45,12');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#E03030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M42,21L48,19');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#E03030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Blink');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Blink","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
    "x": 388.28125,
    "y": 10,
    "width": 1124.60546875,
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
        "id": "ce94189a-6591-e1e9-8b3c-cb241af78ea6",
        "x": 528.2890625,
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
        "id": "65715b0e-161c-2a7d-33ef-9ef9ec30e899",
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
            "id": "65715b0e-161c-2a7d-33ef-9ef9ec30e899-in0",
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
            "name": "65715b0e-161c-2a7d-33ef-9ef9ec30e899-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "65715b0e-161c-2a7d-33ef-9ef9ec30e899-out0",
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
            "name": "65715b0e-161c-2a7d-33ef-9ef9ec30e899-out0",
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
    "id": "6172b312-33b3-fd4e-e708-b5886e57c2dd",
    "x": 1437.88671875,
    "y": 281.9999998,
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
    "composite": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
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
    "id": "dc23ed20-1e99-a713-fdb7-789f12791474",
    "x": 1251.865234375,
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
    "composite": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
    "bgColor": "#FFFFFF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1000",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "9d6997ec-f9cf-60b4-f4f3-c3f8ea8e6ffb",
    "x": 1302.88671875,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.PinState",
    "id": "78476331-b7f6-2efc-217d-07b93fb2854b",
    "x": 976.716796875,
    "y": 219.9999998,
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
    "composite": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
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
    "type": "HwArduino.IO.Constants.ArduinoDigitalPin",
    "id": "8716b412-31b6-b511-0ac0-42bb90979055",
    "x": 1034.724609375,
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
          "value": "LED_BUILTIN",
          "name": ""
        },
        {
          "value": "0",
          "name": ""
        },
        {
          "value": "1",
          "name": ""
        },
        {
          "value": "2",
          "name": ""
        },
        {
          "value": "3",
          "name": ""
        },
        {
          "value": "4",
          "name": ""
        },
        {
          "value": "5",
          "name": ""
        },
        {
          "value": "6",
          "name": ""
        },
        {
          "value": "7",
          "name": ""
        },
        {
          "value": "8",
          "name": ""
        },
        {
          "value": "9",
          "name": ""
        },
        {
          "value": "10",
          "name": ""
        },
        {
          "value": "11",
          "name": ""
        },
        {
          "value": "12",
          "name": ""
        },
        {
          "value": "13",
          "name": ""
        },
        {
          "value": "14",
          "name": ""
        },
        {
          "value": "15",
          "name": ""
        },
        {
          "value": "16",
          "name": ""
        },
        {
          "value": "17",
          "name": ""
        },
        {
          "value": "18",
          "name": ""
        },
        {
          "value": "19",
          "name": ""
        },
        {
          "value": "D0",
          "name": ""
        },
        {
          "value": "D1",
          "name": ""
        },
        {
          "value": "D2",
          "name": ""
        },
        {
          "value": "D3",
          "name": ""
        },
        {
          "value": "D4",
          "name": ""
        },
        {
          "value": "D5",
          "name": ""
        },
        {
          "value": "D6",
          "name": ""
        },
        {
          "value": "D7",
          "name": ""
        },
        {
          "value": "D8",
          "name": ""
        },
        {
          "value": "D9",
          "name": ""
        },
        {
          "value": "D10",
          "name": ""
        },
        {
          "value": "D11",
          "name": ""
        },
        {
          "value": "D12",
          "name": ""
        },
        {
          "value": "D13",
          "name": ""
        },
        {
          "value": "D14",
          "name": ""
        },
        {
          "value": "D15",
          "name": ""
        },
        {
          "value": "D16",
          "name": ""
        },
        {
          "value": "D17",
          "name": ""
        },
        {
          "value": "D18",
          "name": ""
        },
        {
          "value": "D19",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Constants_ArduinoDigitalPin",
    "composite": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "LED_BUILTIN",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.digitalWrite",
    "id": "058d9389-d010-bd69-e3cb-1b9968cdb5f1",
    "x": 1133.865234375,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_digitalWrite",
    "composite": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "19407a65-3867-5df9-1792-372c3a315aa5",
    "x": 754.5625,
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
    "composite": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
    "bgColor": "#FFFFFF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1000",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "aa7d2dc3-34b1-804e-698d-084bb41332ec",
    "x": 805.583984375,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Constants.PinState",
    "id": "f2cf15b7-26d3-ded3-d6ca-cb5aa1c1fe91",
    "x": 477.421875,
    "y": 219.9999998,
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
    "composite": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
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
    "type": "HwArduino.IO.Constants.ArduinoDigitalPin",
    "id": "63733baf-36cc-cfe7-e096-351d03c12c80",
    "x": 537.421875,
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
          "value": "LED_BUILTIN",
          "name": ""
        },
        {
          "value": "0",
          "name": ""
        },
        {
          "value": "1",
          "name": ""
        },
        {
          "value": "2",
          "name": ""
        },
        {
          "value": "3",
          "name": ""
        },
        {
          "value": "4",
          "name": ""
        },
        {
          "value": "5",
          "name": ""
        },
        {
          "value": "6",
          "name": ""
        },
        {
          "value": "7",
          "name": ""
        },
        {
          "value": "8",
          "name": ""
        },
        {
          "value": "9",
          "name": ""
        },
        {
          "value": "10",
          "name": ""
        },
        {
          "value": "11",
          "name": ""
        },
        {
          "value": "12",
          "name": ""
        },
        {
          "value": "13",
          "name": ""
        },
        {
          "value": "14",
          "name": ""
        },
        {
          "value": "15",
          "name": ""
        },
        {
          "value": "16",
          "name": ""
        },
        {
          "value": "17",
          "name": ""
        },
        {
          "value": "18",
          "name": ""
        },
        {
          "value": "19",
          "name": ""
        },
        {
          "value": "D0",
          "name": ""
        },
        {
          "value": "D1",
          "name": ""
        },
        {
          "value": "D2",
          "name": ""
        },
        {
          "value": "D3",
          "name": ""
        },
        {
          "value": "D4",
          "name": ""
        },
        {
          "value": "D5",
          "name": ""
        },
        {
          "value": "D6",
          "name": ""
        },
        {
          "value": "D7",
          "name": ""
        },
        {
          "value": "D8",
          "name": ""
        },
        {
          "value": "D9",
          "name": ""
        },
        {
          "value": "D10",
          "name": ""
        },
        {
          "value": "D11",
          "name": ""
        },
        {
          "value": "D12",
          "name": ""
        },
        {
          "value": "D13",
          "name": ""
        },
        {
          "value": "D14",
          "name": ""
        },
        {
          "value": "D15",
          "name": ""
        },
        {
          "value": "D16",
          "name": ""
        },
        {
          "value": "D17",
          "name": ""
        },
        {
          "value": "D18",
          "name": ""
        },
        {
          "value": "D19",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Constants_ArduinoDigitalPin",
    "composite": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "LED_BUILTIN",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Digital.digitalWrite",
    "id": "1bb31d23-7771-e624-2637-3b5abe70e55c",
    "x": 636.5625,
    "y": 200,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Digital_digitalWrite",
    "composite": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.IO.Digital.pinMode",
    "id": "18039894-c6fd-8878-2f2b-4d5eca6429a6",
    "x": 248.28125,
    "y": 200,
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
    "type": "HwArduino.IO.Constants.ArduinoDigitalPin",
    "id": "3bb6fd8d-69f6-2700-bd77-ef6a88b57a3e",
    "x": 149.140625,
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
          "value": "LED_BUILTIN",
          "name": ""
        },
        {
          "value": "0",
          "name": ""
        },
        {
          "value": "1",
          "name": ""
        },
        {
          "value": "2",
          "name": ""
        },
        {
          "value": "3",
          "name": ""
        },
        {
          "value": "4",
          "name": ""
        },
        {
          "value": "5",
          "name": ""
        },
        {
          "value": "6",
          "name": ""
        },
        {
          "value": "7",
          "name": ""
        },
        {
          "value": "8",
          "name": ""
        },
        {
          "value": "9",
          "name": ""
        },
        {
          "value": "10",
          "name": ""
        },
        {
          "value": "11",
          "name": ""
        },
        {
          "value": "12",
          "name": ""
        },
        {
          "value": "13",
          "name": ""
        },
        {
          "value": "14",
          "name": ""
        },
        {
          "value": "15",
          "name": ""
        },
        {
          "value": "16",
          "name": ""
        },
        {
          "value": "17",
          "name": ""
        },
        {
          "value": "18",
          "name": ""
        },
        {
          "value": "19",
          "name": ""
        },
        {
          "value": "D0",
          "name": ""
        },
        {
          "value": "D1",
          "name": ""
        },
        {
          "value": "D2",
          "name": ""
        },
        {
          "value": "D3",
          "name": ""
        },
        {
          "value": "D4",
          "name": ""
        },
        {
          "value": "D5",
          "name": ""
        },
        {
          "value": "D6",
          "name": ""
        },
        {
          "value": "D7",
          "name": ""
        },
        {
          "value": "D8",
          "name": ""
        },
        {
          "value": "D9",
          "name": ""
        },
        {
          "value": "D10",
          "name": ""
        },
        {
          "value": "D11",
          "name": ""
        },
        {
          "value": "D12",
          "name": ""
        },
        {
          "value": "D13",
          "name": ""
        },
        {
          "value": "D14",
          "name": ""
        },
        {
          "value": "D15",
          "name": ""
        },
        {
          "value": "D16",
          "name": ""
        },
        {
          "value": "D17",
          "name": ""
        },
        {
          "value": "D18",
          "name": ""
        },
        {
          "value": "D19",
          "name": ""
        }
      ],
      "executionOrder": -1
    },
    "cssClass": "HwArduino_IO_Constants_ArduinoDigitalPin",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "LED_BUILTIN",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#080808",
    "fontFamily": null,
    "editor": "draw2d.ui.SelectOptionInplaceEditor"
  },
  {
    "type": "HwArduino.IO.Constants.PinMode",
    "id": "44e8c1a5-bc69-f8bc-6561-1596595b4a6f",
    "x": 69.140625,
    "y": 219.9999998,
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
    "id": "65715b0e-161c-2a7d-33ef-9ef9ec30e899",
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
        "id": "65715b0e-161c-2a7d-33ef-9ef9ec30e899-in0",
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
        "name": "65715b0e-161c-2a7d-33ef-9ef9ec30e899-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "65715b0e-161c-2a7d-33ef-9ef9ec30e899-out0",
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
        "name": "65715b0e-161c-2a7d-33ef-9ef9ec30e899-out0",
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
    "id": "e61e6865-890e-d8ac-3980-69229bfe66af",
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
        "x": 1233.865234375,
        "y": 243.9999998
      },
      {
        "x": 1302.88671875,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "058d9389-d010-bd69-e3cb-1b9968cdb5f1",
      "port": "errorOut"
    },
    "target": {
      "node": "9d6997ec-f9cf-60b4-f4f3-c3f8ea8e6ffb",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6a7c44d2-92a0-c360-bc47-0acb207cac6a",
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
        "x": 736.5625,
        "y": 243.9999998
      },
      {
        "x": 805.583984375,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "1bb31d23-7771-e624-2637-3b5abe70e55c",
      "port": "errorOut"
    },
    "target": {
      "node": "aa7d2dc3-34b1-804e-698d-084bb41332ec",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2975fe23-0eb2-1cd8-1e24-618a0ae0bff2",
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
        "x": 1290.73779296875,
        "y": 219.9999998
      },
      {
        "x": 1302.88671875,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "dc23ed20-1e99-a713-fdb7-789f12791474",
      "port": "out1"
    },
    "target": {
      "node": "9d6997ec-f9cf-60b4-f4f3-c3f8ea8e6ffb",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6d24b37f-4054-a627-70cd-1f4f7e87717a",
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
        "x": 1120.1752783104073,
        "y": 218.6004333695055
      },
      {
        "x": 1127.0202563427038,
        "y": 218.6004333695055
      },
      {
        "x": 1127.0202563427038,
        "y": 219.9999998
      },
      {
        "x": 1133.865234375,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8716b412-31b6-b511-0ac0-42bb90979055",
      "port": "out1"
    },
    "target": {
      "node": "058d9389-d010-bd69-e3cb-1b9968cdb5f1",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ac693e09-4bf4-b69f-54b3-c781f5c91071",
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
        "x": 517.5675370434286,
        "y": 230.6004333695055
      },
      {
        "x": 530,
        "y": 230.5
      },
      {
        "x": 530.5,
        "y": 239
      },
      {
        "x": 626.5,
        "y": 239
      },
      {
        "x": 626.5,
        "y": 231.9999998
      },
      {
        "x": 636.5625,
        "y": 231.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f2cf15b7-26d3-ded3-d6ca-cb5aa1c1fe91",
      "port": "out1"
    },
    "target": {
      "node": "1bb31d23-7771-e624-2637-3b5abe70e55c",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "da034fab-4d06-ccb3-5015-f226e1be1629",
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
        "x": 129.35911806514298,
        "y": 230.6004333695055
      },
      {
        "x": 142,
        "y": 230.5
      },
      {
        "x": 142,
        "y": 239
      },
      {
        "x": 238.5,
        "y": 239
      },
      {
        "x": 238.5,
        "y": 231.9999998
      },
      {
        "x": 248.28125,
        "y": 231.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "44e8c1a5-bc69-f8bc-6561-1596595b4a6f",
      "port": "out1"
    },
    "target": {
      "node": "18039894-c6fd-8878-2f2b-4d5eca6429a6",
      "port": "mode"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3fc6d82a-bd8b-1455-7eeb-c9af6be1853a",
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
        "x": 234.5912939354073,
        "y": 218.6004333695055
      },
      {
        "x": 241.43627196770365,
        "y": 218.6004333695055
      },
      {
        "x": 241.43627196770365,
        "y": 219.9999998
      },
      {
        "x": 248.28125,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3bb6fd8d-69f6-2700-bd77-ef6a88b57a3e",
      "port": "out1"
    },
    "target": {
      "node": "18039894-c6fd-8878-2f2b-4d5eca6429a6",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9fa04f46-b5e3-cd2d-2965-cecfab91cd6b",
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
        "x": 622.8725439354073,
        "y": 218.6004333695055
      },
      {
        "x": 629.7175219677036,
        "y": 218.6004333695055
      },
      {
        "x": 629.7175219677036,
        "y": 219.9999998
      },
      {
        "x": 636.5625,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "63733baf-36cc-cfe7-e096-351d03c12c80",
      "port": "out1"
    },
    "target": {
      "node": "1bb31d23-7771-e624-2637-3b5abe70e55c",
      "port": "pin"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3f3e3ffd-046a-2a6f-b76e-4c8df55cde5b",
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
        "x": 793.43505859375,
        "y": 219.9999998
      },
      {
        "x": 805.583984375,
        "y": 219.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "19407a65-3867-5df9-1792-372c3a315aa5",
      "port": "out1"
    },
    "target": {
      "node": "aa7d2dc3-34b1-804e-698d-084bb41332ec",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1e98f6b6-97f4-37ca-d8f6-193538db528e",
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
        "x": 1014.863016765875,
        "y": 230.6004333695055
      },
      {
        "x": 1027.5,
        "y": 230.5
      },
      {
        "x": 1027.5,
        "y": 239
      },
      {
        "x": 1124,
        "y": 239
      },
      {
        "x": 1124,
        "y": 231.9999998
      },
      {
        "x": 1133.865234375,
        "y": 231.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "78476331-b7f6-2efc-217d-07b93fb2854b",
      "port": "out1"
    },
    "target": {
      "node": "058d9389-d010-bd69-e3cb-1b9968cdb5f1",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f8ab7509-b8ff-316f-7185-df6240e87a91",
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
        "x": 1476.39423828125,
        "y": 293.9999998
      },
      {
        "x": 1490,
        "y": 294
      },
      {
        "x": 1490,
        "y": 286.5
      },
      {
        "x": 1501.6406640624998,
        "y": 286.29999982000004
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6172b312-33b3-fd4e-e708-b5886e57c2dd",
      "port": "out1"
    },
    "target": {
      "node": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "fe04b780-dfca-d8ca-b1e3-0222033bbd15",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "65715b0e-161c-2a7d-33ef-9ef9ec30e899",
      "targetPortName": "65715b0e-161c-2a7d-33ef-9ef9ec30e899-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 348.28125,
        "y": 243.9999998
      },
      {
        "x": 360,
        "y": 244
      },
      {
        "x": 360,
        "y": 243
      },
      {
        "x": 373.28125,
        "y": 243
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "18039894-c6fd-8878-2f2b-4d5eca6429a6",
      "port": "errorOut"
    },
    "target": {
      "node": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
      "port": "65715b0e-161c-2a7d-33ef-9ef9ec30e899-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "520593b1-a0e5-2847-56f3-9c3d5a6cdc01",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "65715b0e-161c-2a7d-33ef-9ef9ec30e899",
      "sourcePortName": "65715b0e-161c-2a7d-33ef-9ef9ec30e899-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 403.28125,
        "y": 243
      },
      {
        "x": 470,
        "y": 243
      },
      {
        "x": 470.5,
        "y": 251
      },
      {
        "x": 626.5,
        "y": 251
      },
      {
        "x": 626.5,
        "y": 243.9999998
      },
      {
        "x": 636.5625,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "2cb8dec3-0341-22bc-dfe2-0bbc9acffbd5",
      "port": "65715b0e-161c-2a7d-33ef-9ef9ec30e899-out0"
    },
    "target": {
      "node": "1bb31d23-7771-e624-2637-3b5abe70e55c",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "40b1b941-ed24-a03b-d4d0-2628ec1fb102",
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
        "x": 905.583984375,
        "y": 243.9999998
      },
      {
        "x": 969.5,
        "y": 244
      },
      {
        "x": 970,
        "y": 251
      },
      {
        "x": 1124,
        "y": 251
      },
      {
        "x": 1124,
        "y": 243.9999998
      },
      {
        "x": 1133.865234375,
        "y": 243.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "aa7d2dc3-34b1-804e-698d-084bb41332ec",
      "port": "error_out"
    },
    "target": {
      "node": "058d9389-d010-bd69-e3cb-1b9968cdb5f1",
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
