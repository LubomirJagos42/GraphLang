Demo.Sequence.Basic = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.Sequence.Basic',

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
        shape = this.canvas.paper.text(0,0,'Basic');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Basic","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

/**
 *  Validation schematic for GraphLang.Shapes.Basic.Loop2.Sequence (flat sequence, frames run from left to right,
 *  wires crossing frame border use tunnels same as loops).
 *  Flat sequence on top level, 3 frames executed from left to right.
 *      constant 5 -> left tunnel of frame 0, frame 0: a = 5 + 5, prints a
 *      frame 1: prints constant 3
 *      frame 2: b = a + 3 (a goes frame 0 right tunnel -> frame 2 left tunnel, 3 goes frame 1 -> frame 2), prints b
 *      b leaves sequence through frame 2 right tunnel and is printed after sequence
 *  Expected output (C++ and python): 10 3 13 13
 */
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.Sequence",
    "id": "4daee8ff-eb59-60e0-ac62-199a08cef163",
    "x": 250,
    "y": 100,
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
    "bgColor": "#D8C8A8",
    "color": "#8A6D3B",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.SequenceFrame",
    "id": "81ab532a-0b48-7182-7a41-682f3028baf5",
    "x": 256,
    "y": 106,
    "width": 188,
    "height": 208,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "4daee8ff-eb59-60e0-ac62-199a08cef163"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "4daee8ff-eb59-60e0-ac62-199a08cef163",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "cb8d48bc-e243-749e-06d8-41d31c7d462f",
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
            "id": "cb8d48bc-e243-749e-06d8-41d31c7d462f-in0",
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
            "name": "cb8d48bc-e243-749e-06d8-41d31c7d462f-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "cb8d48bc-e243-749e-06d8-41d31c7d462f-out0",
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
            "name": "cb8d48bc-e243-749e-06d8-41d31c7d462f-out0",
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
        "id": "c54bec0e-95e6-1244-2632-839d5f0fb571",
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
            "id": "c54bec0e-95e6-1244-2632-839d5f0fb571-in0",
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
            "name": "c54bec0e-95e6-1244-2632-839d5f0fb571-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "c54bec0e-95e6-1244-2632-839d5f0fb571-out0",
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
            "name": "c54bec0e-95e6-1244-2632-839d5f0fb571-out0",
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
        "id": "eddbac9c-709d-71a0-e334-25b0efa554de",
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
            "id": "eddbac9c-709d-71a0-e334-25b0efa554de-in0",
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
            "name": "eddbac9c-709d-71a0-e334-25b0efa554de-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "eddbac9c-709d-71a0-e334-25b0efa554de-out0",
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
            "name": "eddbac9c-709d-71a0-e334-25b0efa554de-out0",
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
    "id": "c73e31ae-e49b-2872-fd05-5a6dab277a6c",
    "x": 316,
    "y": 236,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "81ab532a-0b48-7182-7a41-682f3028baf5",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Add",
    "id": "1d2be8a6-b7c2-9ae1-39a4-98444f99cb7e",
    "x": 316,
    "y": 146,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Add",
    "composite": "81ab532a-0b48-7182-7a41-682f3028baf5",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.SequenceFrame",
    "id": "6f227782-3590-bb54-5d84-24b6d5371506",
    "x": 454,
    "y": 106,
    "width": 188,
    "height": 208,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "4daee8ff-eb59-60e0-ac62-199a08cef163"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "4daee8ff-eb59-60e0-ac62-199a08cef163",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "5b8f38e5-aedd-3e8c-64f5-5990d0c36166",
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
            "id": "5b8f38e5-aedd-3e8c-64f5-5990d0c36166-in0",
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
            "name": "5b8f38e5-aedd-3e8c-64f5-5990d0c36166-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "5b8f38e5-aedd-3e8c-64f5-5990d0c36166-out0",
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
            "name": "5b8f38e5-aedd-3e8c-64f5-5990d0c36166-out0",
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
    "id": "58ff54f4-2e41-09d7-d051-20e272865990",
    "x": 554,
    "y": 236,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "6f227782-3590-bb54-5d84-24b6d5371506",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "63ddf9aa-95dd-e996-b62d-056e7073ec10",
    "x": 484,
    "y": 256,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "6f227782-3590-bb54-5d84-24b6d5371506",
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
    "id": "eb50ecf6-f046-3530-3904-3ee11b13d315",
    "x": 652,
    "y": 106,
    "width": 188,
    "height": 208,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "4daee8ff-eb59-60e0-ac62-199a08cef163"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "4daee8ff-eb59-60e0-ac62-199a08cef163",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "2f012121-a883-2fac-06d4-1a4925754e16",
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
            "id": "2f012121-a883-2fac-06d4-1a4925754e16-in0",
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
            "name": "2f012121-a883-2fac-06d4-1a4925754e16-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "2f012121-a883-2fac-06d4-1a4925754e16-out0",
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
            "name": "2f012121-a883-2fac-06d4-1a4925754e16-out0",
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
        "id": "f5b3a839-8b1c-709f-a8ea-bb5e29f0879a",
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
            "id": "f5b3a839-8b1c-709f-a8ea-bb5e29f0879a-in0",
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
            "name": "f5b3a839-8b1c-709f-a8ea-bb5e29f0879a-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "f5b3a839-8b1c-709f-a8ea-bb5e29f0879a-out0",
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
            "name": "f5b3a839-8b1c-709f-a8ea-bb5e29f0879a-out0",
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
        "id": "892b8504-d270-2fcc-9615-bf372c778300",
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
            "id": "892b8504-d270-2fcc-9615-bf372c778300-in0",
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
            "name": "892b8504-d270-2fcc-9615-bf372c778300-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "892b8504-d270-2fcc-9615-bf372c778300-out0",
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
            "name": "892b8504-d270-2fcc-9615-bf372c778300-out0",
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
    "id": "c350a1bd-38a2-c2c2-b372-5745fb0b9e54",
    "x": 712,
    "y": 236,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "eb50ecf6-f046-3530-3904-3ee11b13d315",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Add",
    "id": "f83a1381-0703-c3cc-88cb-59b26500b1d8",
    "x": 712,
    "y": 146,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Add",
    "composite": "eb50ecf6-f046-3530-3904-3ee11b13d315",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "392f0cef-76e1-a479-da73-ac43798a244b",
    "x": 100,
    "y": 180,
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
    "text": "5",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "7bf3229d-c656-9938-13a2-4769258355ac",
    "x": 906,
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
    "id": "0c42778a-6939-dcee-e2af-caafacff516e",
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
        "x": 792,
        "y": 176
      },
      {
        "x": 812,
        "y": 176
      },
      {
        "x": 812,
        "y": 219.5
      },
      {
        "x": 691.5,
        "y": 219.5
      },
      {
        "x": 691.5,
        "y": 263
      },
      {
        "x": 711.5,
        "y": 263
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f83a1381-0703-c3cc-88cb-59b26500b1d8",
      "port": "out1"
    },
    "target": {
      "node": "c350a1bd-38a2-c2c2-b372-5745fb0b9e54",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d7665ba0-dcd1-b5b2-15f3-631b7f251190",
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
        "x": 501.85,
        "y": 268
      },
      {
        "x": 527.675,
        "y": 268
      },
      {
        "x": 527.675,
        "y": 263
      },
      {
        "x": 553.5,
        "y": 263
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "63ddf9aa-95dd-e996-b62d-056e7073ec10",
      "port": "out1"
    },
    "target": {
      "node": "58ff54f4-2e41-09d7-d051-20e272865990",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9ce05609-e7b4-5890-f4e5-0d59c6668747",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "eddbac9c-709d-71a0-e334-25b0efa554de",
      "targetPortName": "eddbac9c-709d-71a0-e334-25b0efa554de-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 396,
        "y": 176
      },
      {
        "x": 429,
        "y": 176
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "1d2be8a6-b7c2-9ae1-39a4-98444f99cb7e",
      "port": "out1"
    },
    "target": {
      "node": "81ab532a-0b48-7182-7a41-682f3028baf5",
      "port": "eddbac9c-709d-71a0-e334-25b0efa554de-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5340a11b-b452-150d-b4ed-a3bcde5c87a4",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "c54bec0e-95e6-1244-2632-839d5f0fb571",
      "targetPortName": "c54bec0e-95e6-1244-2632-839d5f0fb571-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 117.85,
        "y": 192
      },
      {
        "x": 241,
        "y": 192
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "392f0cef-76e1-a479-da73-ac43798a244b",
      "port": "out1"
    },
    "target": {
      "node": "81ab532a-0b48-7182-7a41-682f3028baf5",
      "port": "c54bec0e-95e6-1244-2632-839d5f0fb571-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a477e8f3-ddef-7187-87bc-be2c7dd99337",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "c54bec0e-95e6-1244-2632-839d5f0fb571",
      "sourcePortName": "c54bec0e-95e6-1244-2632-839d5f0fb571-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 271,
        "y": 192
      },
      {
        "x": 316,
        "y": 192.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "81ab532a-0b48-7182-7a41-682f3028baf5",
      "port": "c54bec0e-95e6-1244-2632-839d5f0fb571-out0"
    },
    "target": {
      "node": "1d2be8a6-b7c2-9ae1-39a4-98444f99cb7e",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d8d3e4d5-fcae-471c-ee37-fa554d94cc44",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "cb8d48bc-e243-749e-06d8-41d31c7d462f",
      "targetPortName": "cb8d48bc-e243-749e-06d8-41d31c7d462f-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 117.85,
        "y": 192
      },
      {
        "x": 179.425,
        "y": 192
      },
      {
        "x": 179.425,
        "y": 159
      },
      {
        "x": 241,
        "y": 159
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "392f0cef-76e1-a479-da73-ac43798a244b",
      "port": "out1"
    },
    "target": {
      "node": "81ab532a-0b48-7182-7a41-682f3028baf5",
      "port": "cb8d48bc-e243-749e-06d8-41d31c7d462f-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f64f7616-276a-5890-9e0f-fcea2b45fb35",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "cb8d48bc-e243-749e-06d8-41d31c7d462f",
      "sourcePortName": "cb8d48bc-e243-749e-06d8-41d31c7d462f-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 271,
        "y": 159
      },
      {
        "x": 293.5,
        "y": 159
      },
      {
        "x": 293.5,
        "y": 159.9999998
      },
      {
        "x": 316,
        "y": 159.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "81ab532a-0b48-7182-7a41-682f3028baf5",
      "port": "cb8d48bc-e243-749e-06d8-41d31c7d462f-out0"
    },
    "target": {
      "node": "1d2be8a6-b7c2-9ae1-39a4-98444f99cb7e",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ba32c594-7268-3a60-8f36-2f1b27399984",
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
        "x": 396,
        "y": 176
      },
      {
        "x": 416,
        "y": 176
      },
      {
        "x": 416,
        "y": 219.5
      },
      {
        "x": 295.5,
        "y": 219.5
      },
      {
        "x": 295.5,
        "y": 263
      },
      {
        "x": 315.5,
        "y": 263
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "1d2be8a6-b7c2-9ae1-39a4-98444f99cb7e",
      "port": "out1"
    },
    "target": {
      "node": "c73e31ae-e49b-2872-fd05-5a6dab277a6c",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6cd468a9-802e-aef4-af15-5e49d4ab639d",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "5b8f38e5-aedd-3e8c-64f5-5990d0c36166",
      "targetPortName": "5b8f38e5-aedd-3e8c-64f5-5990d0c36166-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 501.85,
        "y": 268
      },
      {
        "x": 564.425,
        "y": 268
      },
      {
        "x": 564.425,
        "y": 192
      },
      {
        "x": 627,
        "y": 192
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "63ddf9aa-95dd-e996-b62d-056e7073ec10",
      "port": "out1"
    },
    "target": {
      "node": "6f227782-3590-bb54-5d84-24b6d5371506",
      "port": "5b8f38e5-aedd-3e8c-64f5-5990d0c36166-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "60dd0ed0-ddf6-1e72-1ef4-0a5b72db91e8",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "2f012121-a883-2fac-06d4-1a4925754e16",
      "sourcePortName": "2f012121-a883-2fac-06d4-1a4925754e16-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 667,
        "y": 159
      },
      {
        "x": 689.5,
        "y": 159
      },
      {
        "x": 689.5,
        "y": 159.9999998
      },
      {
        "x": 712,
        "y": 159.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "eb50ecf6-f046-3530-3904-3ee11b13d315",
      "port": "2f012121-a883-2fac-06d4-1a4925754e16-out0"
    },
    "target": {
      "node": "f83a1381-0703-c3cc-88cb-59b26500b1d8",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "33630d15-0373-b4f2-e12c-04cf80adf20c",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "eddbac9c-709d-71a0-e334-25b0efa554de",
      "sourcePortName": "eddbac9c-709d-71a0-e334-25b0efa554de-out0",
      "targetTunnel": "2f012121-a883-2fac-06d4-1a4925754e16",
      "targetPortName": "2f012121-a883-2fac-06d4-1a4925754e16-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 459,
        "y": 176
      },
      {
        "x": 548,
        "y": 176
      },
      {
        "x": 548,
        "y": 159
      },
      {
        "x": 637,
        "y": 159
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "81ab532a-0b48-7182-7a41-682f3028baf5",
      "port": "eddbac9c-709d-71a0-e334-25b0efa554de-out0"
    },
    "target": {
      "node": "eb50ecf6-f046-3530-3904-3ee11b13d315",
      "port": "2f012121-a883-2fac-06d4-1a4925754e16-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b2b63ed9-acb8-f63c-d206-31008cc7ae54",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "f5b3a839-8b1c-709f-a8ea-bb5e29f0879a",
      "sourcePortName": "f5b3a839-8b1c-709f-a8ea-bb5e29f0879a-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 667,
        "y": 192
      },
      {
        "x": 712,
        "y": 192.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "eb50ecf6-f046-3530-3904-3ee11b13d315",
      "port": "f5b3a839-8b1c-709f-a8ea-bb5e29f0879a-out0"
    },
    "target": {
      "node": "f83a1381-0703-c3cc-88cb-59b26500b1d8",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7e617119-ccde-51f2-05d2-cef5720c32ba",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "5b8f38e5-aedd-3e8c-64f5-5990d0c36166",
      "sourcePortName": "5b8f38e5-aedd-3e8c-64f5-5990d0c36166-out0",
      "targetTunnel": "f5b3a839-8b1c-709f-a8ea-bb5e29f0879a",
      "targetPortName": "f5b3a839-8b1c-709f-a8ea-bb5e29f0879a-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 657,
        "y": 192
      },
      {
        "x": 677,
        "y": 192
      },
      {
        "x": 677,
        "y": 192
      },
      {
        "x": 617,
        "y": 192
      },
      {
        "x": 617,
        "y": 192
      },
      {
        "x": 637,
        "y": 192
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6f227782-3590-bb54-5d84-24b6d5371506",
      "port": "5b8f38e5-aedd-3e8c-64f5-5990d0c36166-out0"
    },
    "target": {
      "node": "eb50ecf6-f046-3530-3904-3ee11b13d315",
      "port": "f5b3a839-8b1c-709f-a8ea-bb5e29f0879a-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "98cb66e4-e7ea-929b-d8d6-6f3320233acb",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "892b8504-d270-2fcc-9615-bf372c778300",
      "targetPortName": "892b8504-d270-2fcc-9615-bf372c778300-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 792,
        "y": 176
      },
      {
        "x": 825,
        "y": 176
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f83a1381-0703-c3cc-88cb-59b26500b1d8",
      "port": "out1"
    },
    "target": {
      "node": "eb50ecf6-f046-3530-3904-3ee11b13d315",
      "port": "892b8504-d270-2fcc-9615-bf372c778300-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "dc2a3740-0839-9fd1-f510-3b18be57387f",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "892b8504-d270-2fcc-9615-bf372c778300",
      "sourcePortName": "892b8504-d270-2fcc-9615-bf372c778300-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 855,
        "y": 176
      },
      {
        "x": 880.25,
        "y": 176
      },
      {
        "x": 880.25,
        "y": 187
      },
      {
        "x": 905.5,
        "y": 187
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "eb50ecf6-f046-3530-3904-3ee11b13d315",
      "port": "892b8504-d270-2fcc-9615-bf372c778300-out0"
    },
    "target": {
      "node": "7bf3229d-c656-9938-13a2-4769258355ac",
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
