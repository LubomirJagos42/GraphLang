Demo.Sequence.ForLoop = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.Sequence.ForLoop',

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
        shape = this.canvas.paper.path('M8,19L52,19L52,39L8,39Z');
        shape.attr({"stroke":"#8A6D3B","stroke-width":2,"fill":"#D8C8A8","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M11,22L21,22L21,36L11,36Z');
        shape.attr({"stroke":"#8A6D3B","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M25,22L35,22L35,36L25,36Z');
        shape.attr({"stroke":"#8A6D3B","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M39,22L49,22L49,36L39,36Z');
        shape.attr({"stroke":"#8A6D3B","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":16,"y":29,"text-anchor":"middle","text":"1","font-size":8,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'2');
        shape.attr({"x":30,"y":29,"text-anchor":"middle","text":"2","font-size":8,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'3');
        shape.attr({"x":44,"y":29,"text-anchor":"middle","text":"3","font-size":8,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'Demo');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Demo","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'ForLoop');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"ForLoop","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

/**
 *  Validation schematic for GraphLang.Shapes.Basic.Loop2.Sequence (flat sequence, frames run from left to right,
 *  wires crossing frame border use tunnels same as loops).
 *  Sequence inside FOR LOOP (count 3), iteration index i goes into frame 0 through loop and frame left tunnels.
 *      frame 0: a = i + i, prints a; frame 1: prints 3; frame 2: b = a + 3, prints b
 *      b is printed in loop after sequence and after loop (value from last iteration through loop right tunnel)
 *  Expected output: 0 3 3 3 2 3 5 5 4 3 7 7 7
 */
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.ForLoop",
    "id": "6e8ce196-38d3-25ea-d475-d021f42944f8",
    "x": 150,
    "y": 80,
    "width": 900,
    "height": 320,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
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
        "id": "81d46a17-37a5-99b2-7d01-bbdc5ab5a49a",
        "x": 422.4892578125,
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
        "id": "6dfe4295-9642-f646-6c8c-68faf722ab0a",
        "x": 885,
        "y": 99.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_RightTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "6dfe4295-9642-f646-6c8c-68faf722ab0a-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "6dfe4295-9642-f646-6c8c-68faf722ab0a-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "6dfe4295-9642-f646-6c8c-68faf722ab0a-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "6dfe4295-9642-f646-6c8c-68faf722ab0a-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.RightRelPortLocator",
        "locatorX": 15,
        "locatorY": 31.093749999999996
      }
    ]
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "8e0a1c16-116b-61c4-9431-89e0a35491b3",
    "x": 936,
    "y": 160,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "6e8ce196-38d3-25ea-d475-d021f42944f8",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.Sequence",
    "id": "000eb48d-d587-8eee-10c8-83b4a561c6e9",
    "x": 300,
    "y": 130,
    "width": 596,
    "height": 220,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": false,
      "isSequence": true
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_Sequence",
    "composite": "6e8ce196-38d3-25ea-d475-d021f42944f8",
    "bgColor": "#D8C8A8",
    "color": "#8A6D3B",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "1210c71b-82f1-6b31-dd32-84ef0983efe5",
    "x": 40,
    "y": 100,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "3",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.SequenceFrame",
    "id": "bf122d7e-8996-a33a-6998-f69b499e6df3",
    "x": 306,
    "y": 136,
    "width": 188,
    "height": 208,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "000eb48d-d587-8eee-10c8-83b4a561c6e9"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "000eb48d-d587-8eee-10c8-83b4a561c6e9",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "a3d1e3c9-d426-835c-19cd-4f0b554575f9",
        "x": -15,
        "y": 45.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "a3d1e3c9-d426-835c-19cd-4f0b554575f9-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "a3d1e3c9-d426-835c-19cd-4f0b554575f9-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "a3d1e3c9-d426-835c-19cd-4f0b554575f9-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "a3d1e3c9-d426-835c-19cd-4f0b554575f9-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.LeftRelPortLocator",
        "locatorX": 15,
        "locatorY": 21.875
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "1bc10354-42d1-4723-8684-10370e54b2d1",
        "x": -15,
        "y": 78.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "1bc10354-42d1-4723-8684-10370e54b2d1-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "1bc10354-42d1-4723-8684-10370e54b2d1-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "1bc10354-42d1-4723-8684-10370e54b2d1-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "1bc10354-42d1-4723-8684-10370e54b2d1-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.LeftRelPortLocator",
        "locatorX": 15,
        "locatorY": 37.74038461538461
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "e5c12447-4619-947c-f765-d915c7a34d46",
        "x": 173,
        "y": 62.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_RightTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "e5c12447-4619-947c-f765-d915c7a34d46-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "e5c12447-4619-947c-f765-d915c7a34d46-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "e5c12447-4619-947c-f765-d915c7a34d46-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "e5c12447-4619-947c-f765-d915c7a34d46-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.RightRelPortLocator",
        "locatorX": 15,
        "locatorY": 30.048076923076923
      }
    ]
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "aeb6a8a3-60b8-2575-fa0a-e4cc12363588",
    "x": 366,
    "y": 266,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "bf122d7e-8996-a33a-6998-f69b499e6df3",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Add",
    "id": "f0db457b-d2b0-3f47-602f-a7e365a46b47",
    "x": 366,
    "y": 176,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Add",
    "composite": "bf122d7e-8996-a33a-6998-f69b499e6df3",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.SequenceFrame",
    "id": "570bc93a-c1b3-2b6a-63b8-88c09edd6e6c",
    "x": 504,
    "y": 136,
    "width": 188,
    "height": 208,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "000eb48d-d587-8eee-10c8-83b4a561c6e9"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "000eb48d-d587-8eee-10c8-83b4a561c6e9",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "6e35eb56-0234-32be-e7e0-3271d11fb02a",
        "x": 173,
        "y": 78.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_RightTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "6e35eb56-0234-32be-e7e0-3271d11fb02a-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "6e35eb56-0234-32be-e7e0-3271d11fb02a-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "6e35eb56-0234-32be-e7e0-3271d11fb02a-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "6e35eb56-0234-32be-e7e0-3271d11fb02a-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.RightRelPortLocator",
        "locatorX": 15,
        "locatorY": 37.74038461538461
      }
    ]
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "5ee1641c-5ddb-f0af-241b-6db03c154c87",
    "x": 604,
    "y": 266,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "570bc93a-c1b3-2b6a-63b8-88c09edd6e6c",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "d6dbcc5e-c6ed-a2c3-ec3d-a5e6c6a9f532",
    "x": 534,
    "y": 286,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "570bc93a-c1b3-2b6a-63b8-88c09edd6e6c",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "3",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.SequenceFrame",
    "id": "5ebe41e8-fbe6-f07c-48b1-5999d5b213a3",
    "x": 702,
    "y": 136,
    "width": 188,
    "height": 208,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "000eb48d-d587-8eee-10c8-83b4a561c6e9"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "000eb48d-d587-8eee-10c8-83b4a561c6e9",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "683b83c2-da75-8ec5-bc1a-4ed8d7610e6e",
        "x": -15,
        "y": 45.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "683b83c2-da75-8ec5-bc1a-4ed8d7610e6e-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "683b83c2-da75-8ec5-bc1a-4ed8d7610e6e-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "683b83c2-da75-8ec5-bc1a-4ed8d7610e6e-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "683b83c2-da75-8ec5-bc1a-4ed8d7610e6e-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.LeftRelPortLocator",
        "locatorX": 15,
        "locatorY": 21.875
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "4e052f05-41de-6817-0409-02dfffddc2bc",
        "x": -15,
        "y": 78.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "4e052f05-41de-6817-0409-02dfffddc2bc-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "4e052f05-41de-6817-0409-02dfffddc2bc-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "4e052f05-41de-6817-0409-02dfffddc2bc-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "4e052f05-41de-6817-0409-02dfffddc2bc-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.LeftRelPortLocator",
        "locatorX": 15,
        "locatorY": 37.74038461538461
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "95e5e4ab-d1f0-5e1a-cf1a-261448b29520",
        "x": 173,
        "y": 43.50000000000001,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_RightTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "95e5e4ab-d1f0-5e1a-cf1a-261448b29520-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "95e5e4ab-d1f0-5e1a-cf1a-261448b29520-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "95e5e4ab-d1f0-5e1a-cf1a-261448b29520-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "95e5e4ab-d1f0-5e1a-cf1a-261448b29520-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.RightRelPortLocator",
        "locatorX": 15,
        "locatorY": 20.91346153846154
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "af36a5e7-6abc-9846-932b-9faa98170996",
        "x": 173,
        "y": 62.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_RightTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "af36a5e7-6abc-9846-932b-9faa98170996-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "af36a5e7-6abc-9846-932b-9faa98170996-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "af36a5e7-6abc-9846-932b-9faa98170996-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "af36a5e7-6abc-9846-932b-9faa98170996-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.RightRelPortLocator",
        "locatorX": 15,
        "locatorY": 30.048076923076923
      }
    ]
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "aae1d4cf-7216-277b-af3e-09b220541a6c",
    "x": 762,
    "y": 266,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "5ebe41e8-fbe6-f07c-48b1-5999d5b213a3",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Add",
    "id": "7d322830-dad0-0461-503f-9e604a4e0893",
    "x": 762,
    "y": 176,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Add",
    "composite": "5ebe41e8-fbe6-f07c-48b1-5999d5b213a3",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "27d99ef8-b29b-9e5a-2ec5-c38e06fe4805",
    "x": 1150,
    "y": 160,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HoverConnection",
    "id": "4948fdc7-b2fc-b9c3-b806-cd814026c413",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "af36a5e7-6abc-9846-932b-9faa98170996",
      "sourcePortName": "af36a5e7-6abc-9846-932b-9faa98170996-out0",
      "targetTunnel": "6dfe4295-9642-f646-6c8c-68faf722ab0a",
      "targetPortName": "6dfe4295-9642-f646-6c8c-68faf722ab0a-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 905,
        "y": 206
      },
      {
        "x": 970,
        "y": 206
      },
      {
        "x": 970,
        "y": 187
      },
      {
        "x": 1035,
        "y": 187
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5ebe41e8-fbe6-f07c-48b1-5999d5b213a3",
      "port": "af36a5e7-6abc-9846-932b-9faa98170996-out0"
    },
    "target": {
      "node": "6e8ce196-38d3-25ea-d475-d021f42944f8",
      "port": "6dfe4295-9642-f646-6c8c-68faf722ab0a-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0550a129-cedb-f1c5-26f0-e9c69bf74943",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "af36a5e7-6abc-9846-932b-9faa98170996",
      "targetPortName": "af36a5e7-6abc-9846-932b-9faa98170996-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 842,
        "y": 206
      },
      {
        "x": 875,
        "y": 206
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7d322830-dad0-0461-503f-9e604a4e0893",
      "port": "out1"
    },
    "target": {
      "node": "5ebe41e8-fbe6-f07c-48b1-5999d5b213a3",
      "port": "af36a5e7-6abc-9846-932b-9faa98170996-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ea44f15c-4efc-bb9f-800a-e17710ad9d56",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "95e5e4ab-d1f0-5e1a-cf1a-261448b29520",
      "targetPortName": "95e5e4ab-d1f0-5e1a-cf1a-261448b29520-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 842,
        "y": 206
      },
      {
        "x": 858.5,
        "y": 206
      },
      {
        "x": 858.5,
        "y": 187
      },
      {
        "x": 875,
        "y": 187
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7d322830-dad0-0461-503f-9e604a4e0893",
      "port": "out1"
    },
    "target": {
      "node": "5ebe41e8-fbe6-f07c-48b1-5999d5b213a3",
      "port": "95e5e4ab-d1f0-5e1a-cf1a-261448b29520-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a3aaa03c-81d1-1b36-d3c2-d69be30cfac9",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "95e5e4ab-d1f0-5e1a-cf1a-261448b29520",
      "sourcePortName": "95e5e4ab-d1f0-5e1a-cf1a-261448b29520-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 905,
        "y": 187
      },
      {
        "x": 935.5,
        "y": 187
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5ebe41e8-fbe6-f07c-48b1-5999d5b213a3",
      "port": "95e5e4ab-d1f0-5e1a-cf1a-261448b29520-out0"
    },
    "target": {
      "node": "8e0a1c16-116b-61c4-9431-89e0a35491b3",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "136c9197-80f1-1236-e524-ed5abfa4c551",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "6e35eb56-0234-32be-e7e0-3271d11fb02a",
      "sourcePortName": "6e35eb56-0234-32be-e7e0-3271d11fb02a-out0",
      "targetTunnel": "4e052f05-41de-6817-0409-02dfffddc2bc",
      "targetPortName": "4e052f05-41de-6817-0409-02dfffddc2bc-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 707,
        "y": 222
      },
      {
        "x": 727,
        "y": 222
      },
      {
        "x": 727,
        "y": 222
      },
      {
        "x": 667,
        "y": 222
      },
      {
        "x": 667,
        "y": 222
      },
      {
        "x": 687,
        "y": 222
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "570bc93a-c1b3-2b6a-63b8-88c09edd6e6c",
      "port": "6e35eb56-0234-32be-e7e0-3271d11fb02a-out0"
    },
    "target": {
      "node": "5ebe41e8-fbe6-f07c-48b1-5999d5b213a3",
      "port": "4e052f05-41de-6817-0409-02dfffddc2bc-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8792b653-9cef-5714-8e49-bff1fff37395",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "4e052f05-41de-6817-0409-02dfffddc2bc",
      "sourcePortName": "4e052f05-41de-6817-0409-02dfffddc2bc-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 717,
        "y": 222
      },
      {
        "x": 762,
        "y": 222.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5ebe41e8-fbe6-f07c-48b1-5999d5b213a3",
      "port": "4e052f05-41de-6817-0409-02dfffddc2bc-out0"
    },
    "target": {
      "node": "7d322830-dad0-0461-503f-9e604a4e0893",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f9a5484c-478e-85a7-a9ef-9dd459d166b7",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "e5c12447-4619-947c-f765-d915c7a34d46",
      "sourcePortName": "e5c12447-4619-947c-f765-d915c7a34d46-out0",
      "targetTunnel": "683b83c2-da75-8ec5-bc1a-4ed8d7610e6e",
      "targetPortName": "683b83c2-da75-8ec5-bc1a-4ed8d7610e6e-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 509,
        "y": 206
      },
      {
        "x": 598,
        "y": 206
      },
      {
        "x": 598,
        "y": 189
      },
      {
        "x": 687,
        "y": 189
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "bf122d7e-8996-a33a-6998-f69b499e6df3",
      "port": "e5c12447-4619-947c-f765-d915c7a34d46-out0"
    },
    "target": {
      "node": "5ebe41e8-fbe6-f07c-48b1-5999d5b213a3",
      "port": "683b83c2-da75-8ec5-bc1a-4ed8d7610e6e-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7d48edae-cf54-0335-4b97-77b8ee67f54c",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "683b83c2-da75-8ec5-bc1a-4ed8d7610e6e",
      "sourcePortName": "683b83c2-da75-8ec5-bc1a-4ed8d7610e6e-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 717,
        "y": 189
      },
      {
        "x": 739.5,
        "y": 189
      },
      {
        "x": 739.5,
        "y": 189.9999998
      },
      {
        "x": 762,
        "y": 189.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5ebe41e8-fbe6-f07c-48b1-5999d5b213a3",
      "port": "683b83c2-da75-8ec5-bc1a-4ed8d7610e6e-out0"
    },
    "target": {
      "node": "7d322830-dad0-0461-503f-9e604a4e0893",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2da97a0b-d283-0d93-6c1a-5f81f422340f",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "6e35eb56-0234-32be-e7e0-3271d11fb02a",
      "targetPortName": "6e35eb56-0234-32be-e7e0-3271d11fb02a-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 551.85,
        "y": 298
      },
      {
        "x": 614.425,
        "y": 298
      },
      {
        "x": 614.425,
        "y": 222
      },
      {
        "x": 677,
        "y": 222
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d6dbcc5e-c6ed-a2c3-ec3d-a5e6c6a9f532",
      "port": "out1"
    },
    "target": {
      "node": "570bc93a-c1b3-2b6a-63b8-88c09edd6e6c",
      "port": "6e35eb56-0234-32be-e7e0-3271d11fb02a-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c285ab76-aef3-27fe-d1b6-028227da322d",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 446,
        "y": 206
      },
      {
        "x": 466,
        "y": 206
      },
      {
        "x": 466,
        "y": 249.5
      },
      {
        "x": 345.5,
        "y": 249.5
      },
      {
        "x": 345.5,
        "y": 293
      },
      {
        "x": 365.5,
        "y": 293
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f0db457b-d2b0-3f47-602f-a7e365a46b47",
      "port": "out1"
    },
    "target": {
      "node": "aeb6a8a3-60b8-2575-fa0a-e4cc12363588",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "53ff3319-7b00-6992-f23a-f30468558083",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 57.85,
        "y": 112
      },
      {
        "x": 143.7,
        "y": 112
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "1210c71b-82f1-6b31-dd32-84ef0983efe5",
      "port": "out1"
    },
    "target": {
      "node": "6e8ce196-38d3-25ea-d475-d021f42944f8",
      "port": "iterationTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "abb3ab46-4e98-c327-a36e-bf1363e3510f",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "a3d1e3c9-d426-835c-19cd-4f0b554575f9",
      "sourcePortName": "a3d1e3c9-d426-835c-19cd-4f0b554575f9-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 321,
        "y": 189
      },
      {
        "x": 343.5,
        "y": 189
      },
      {
        "x": 343.5,
        "y": 189.9999998
      },
      {
        "x": 366,
        "y": 189.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "bf122d7e-8996-a33a-6998-f69b499e6df3",
      "port": "a3d1e3c9-d426-835c-19cd-4f0b554575f9-out0"
    },
    "target": {
      "node": "f0db457b-d2b0-3f47-602f-a7e365a46b47",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f3027abb-e5ed-35b0-2841-032131e8b2b1",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "a3d1e3c9-d426-835c-19cd-4f0b554575f9",
      "targetPortName": "a3d1e3c9-d426-835c-19cd-4f0b554575f9-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 168,
        "y": 112
      },
      {
        "x": 229.5,
        "y": 112
      },
      {
        "x": 229.5,
        "y": 189
      },
      {
        "x": 291,
        "y": 189
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6e8ce196-38d3-25ea-d475-d021f42944f8",
      "port": "iterationTerminalOutput"
    },
    "target": {
      "node": "bf122d7e-8996-a33a-6998-f69b499e6df3",
      "port": "a3d1e3c9-d426-835c-19cd-4f0b554575f9-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "85baf5ba-5824-291e-8405-ad92b9fabde6",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "1bc10354-42d1-4723-8684-10370e54b2d1",
      "sourcePortName": "1bc10354-42d1-4723-8684-10370e54b2d1-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 321,
        "y": 222
      },
      {
        "x": 366,
        "y": 222.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "bf122d7e-8996-a33a-6998-f69b499e6df3",
      "port": "1bc10354-42d1-4723-8684-10370e54b2d1-out0"
    },
    "target": {
      "node": "f0db457b-d2b0-3f47-602f-a7e365a46b47",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6f604b5f-98ca-c625-9f91-564c02075825",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "1bc10354-42d1-4723-8684-10370e54b2d1",
      "targetPortName": "1bc10354-42d1-4723-8684-10370e54b2d1-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 168,
        "y": 112
      },
      {
        "x": 229.5,
        "y": 112
      },
      {
        "x": 229.5,
        "y": 222
      },
      {
        "x": 291,
        "y": 222
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6e8ce196-38d3-25ea-d475-d021f42944f8",
      "port": "iterationTerminalOutput"
    },
    "target": {
      "node": "bf122d7e-8996-a33a-6998-f69b499e6df3",
      "port": "1bc10354-42d1-4723-8684-10370e54b2d1-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "75905907-3d09-aa6f-a666-a6989662e391",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "e5c12447-4619-947c-f765-d915c7a34d46",
      "targetPortName": "e5c12447-4619-947c-f765-d915c7a34d46-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 446,
        "y": 206
      },
      {
        "x": 479,
        "y": 206
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f0db457b-d2b0-3f47-602f-a7e365a46b47",
      "port": "out1"
    },
    "target": {
      "node": "bf122d7e-8996-a33a-6998-f69b499e6df3",
      "port": "e5c12447-4619-947c-f765-d915c7a34d46-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "de721709-055c-00ab-99d8-0e527a107df5",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 551.85,
        "y": 298
      },
      {
        "x": 577.675,
        "y": 298
      },
      {
        "x": 577.675,
        "y": 293
      },
      {
        "x": 603.5,
        "y": 293
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d6dbcc5e-c6ed-a2c3-ec3d-a5e6c6a9f532",
      "port": "out1"
    },
    "target": {
      "node": "5ee1641c-5ddb-f0af-241b-6db03c154c87",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "385c679e-a2a7-3d60-aa53-546116a1b7a0",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 842,
        "y": 206
      },
      {
        "x": 862,
        "y": 206
      },
      {
        "x": 862,
        "y": 249.5
      },
      {
        "x": 741.5,
        "y": 249.5
      },
      {
        "x": 741.5,
        "y": 293
      },
      {
        "x": 761.5,
        "y": 293
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7d322830-dad0-0461-503f-9e604a4e0893",
      "port": "out1"
    },
    "target": {
      "node": "aae1d4cf-7216-277b-af3e-09b220541a6c",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "067024e7-6f90-fe55-3617-415515f09f14",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "6dfe4295-9642-f646-6c8c-68faf722ab0a",
      "sourcePortName": "6dfe4295-9642-f646-6c8c-68faf722ab0a-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 1065,
        "y": 187
      },
      {
        "x": 1149.5,
        "y": 187
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6e8ce196-38d3-25ea-d475-d021f42944f8",
      "port": "6dfe4295-9642-f646-6c8c-68faf722ab0a-out0"
    },
    "target": {
      "node": "27d99ef8-b29b-9e5a-2ec5-c38e06fe4805",
      "port": "Port"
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
