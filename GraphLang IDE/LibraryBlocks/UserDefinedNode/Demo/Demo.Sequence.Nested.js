Demo.Sequence.Nested = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.Sequence.Nested',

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
        shape = this.canvas.paper.text(0,0,'Nested');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Nested","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

/**
 *  Validation schematic for GraphLang.Shapes.Basic.Loop2.Sequence (flat sequence, frames run from left to right,
 *  wires crossing frame border use tunnels same as loops).
 *  Sequence nested in frame 0 of outer sequence (2 frames).
 *      inner sequence (same as Demo.Sequence.Basic) prints 10 3 13, its result goes through inner frame 2 right tunnel,
 *      outer frame 0 right tunnel and outer frame 1 left tunnel
 *      outer frame 1 prints constant 99 and inner result 13 (no data dependency inside frame, order by execution order)
 *  Expected output: 10 3 13 99 13
 */
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.Sequence",
    "id": "f6f87ff1-a427-b8ac-d07d-fc6b4ed3c7fe",
    "x": 200,
    "y": 80,
    "width": 1278,
    "height": 320,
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
    "id": "8612388b-5594-e106-e055-ab5f90c39f43",
    "x": 206,
    "y": 86,
    "width": 628,
    "height": 308,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "f6f87ff1-a427-b8ac-d07d-fc6b4ed3c7fe"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "f6f87ff1-a427-b8ac-d07d-fc6b4ed3c7fe",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "584cee43-0743-4fc0-122e-d267f5993dae",
        "x": -15,
        "y": 91.5,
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
            "id": "584cee43-0743-4fc0-122e-d267f5993dae-in0",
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
            "name": "584cee43-0743-4fc0-122e-d267f5993dae-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "584cee43-0743-4fc0-122e-d267f5993dae-out0",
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
            "name": "584cee43-0743-4fc0-122e-d267f5993dae-out0",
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
        "locatorY": 29.707792207792206
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "18369646-c134-1390-3524-f6a5b64b3613",
        "x": -15,
        "y": 124.49999999999999,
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
            "id": "18369646-c134-1390-3524-f6a5b64b3613-in0",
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
            "name": "18369646-c134-1390-3524-f6a5b64b3613-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "18369646-c134-1390-3524-f6a5b64b3613-out0",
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
            "name": "18369646-c134-1390-3524-f6a5b64b3613-out0",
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
        "locatorY": 40.42207792207792
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "e70460bb-2479-51e3-761e-95d604742d3f",
        "x": 613,
        "y": 108.5,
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
            "id": "e70460bb-2479-51e3-761e-95d604742d3f-in0",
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
            "name": "e70460bb-2479-51e3-761e-95d604742d3f-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "e70460bb-2479-51e3-761e-95d604742d3f-out0",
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
            "name": "e70460bb-2479-51e3-761e-95d604742d3f-out0",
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
        "locatorY": 35.22727272727273
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.Sequence",
    "id": "f8107b3d-bb2d-b9ff-40d4-6dcf97407185",
    "x": 221,
    "y": 126,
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
    "composite": "8612388b-5594-e106-e055-ab5f90c39f43",
    "bgColor": "#D8C8A8",
    "color": "#8A6D3B",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.SequenceFrame",
    "id": "5ff33b34-edf1-5ed1-224b-2a7ee403f4ef",
    "x": 844,
    "y": 86,
    "width": 628,
    "height": 308,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "f6f87ff1-a427-b8ac-d07d-fc6b4ed3c7fe"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "f6f87ff1-a427-b8ac-d07d-fc6b4ed3c7fe",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "f9391e90-a040-4dda-9689-2053fe44658a",
        "x": -15,
        "y": 108.5,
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
            "id": "f9391e90-a040-4dda-9689-2053fe44658a-in0",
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
            "name": "f9391e90-a040-4dda-9689-2053fe44658a-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "f9391e90-a040-4dda-9689-2053fe44658a-out0",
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
            "name": "f9391e90-a040-4dda-9689-2053fe44658a-out0",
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
        "locatorY": 35.22727272727273
      }
    ]
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "0f8d0e85-2b00-77c5-0547-868a10159b46",
    "x": 964,
    "y": 286,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "5ff33b34-edf1-5ed1-224b-2a7ee403f4ef",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "abda03d4-35a2-46f6-0c31-af151b9aae79",
    "x": 884,
    "y": 306,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "5ff33b34-edf1-5ed1-224b-2a7ee403f4ef",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "99",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "81ecf597-d001-4693-a95e-ac51844fc22b",
    "x": 964,
    "y": 126,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "5ff33b34-edf1-5ed1-224b-2a7ee403f4ef",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "0dfe7881-c1f9-7959-37cf-fc786d323b65",
    "x": 80,
    "y": 220,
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
    "type": "GraphLang.Shapes.Basic.Loop2.SequenceFrame",
    "id": "05ee11ad-1655-4d67-02a2-95d682715d12",
    "x": 227,
    "y": 132,
    "width": 188,
    "height": 208,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "f8107b3d-bb2d-b9ff-40d4-6dcf97407185"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "f8107b3d-bb2d-b9ff-40d4-6dcf97407185",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "691b8bf7-8c60-a803-3644-15e1da62b3b3",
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
            "id": "691b8bf7-8c60-a803-3644-15e1da62b3b3-in0",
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
            "name": "691b8bf7-8c60-a803-3644-15e1da62b3b3-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "691b8bf7-8c60-a803-3644-15e1da62b3b3-out0",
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
            "name": "691b8bf7-8c60-a803-3644-15e1da62b3b3-out0",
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
        "id": "e150c860-77a0-e016-6b13-3fd01e60ed02",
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
            "id": "e150c860-77a0-e016-6b13-3fd01e60ed02-in0",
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
            "name": "e150c860-77a0-e016-6b13-3fd01e60ed02-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "e150c860-77a0-e016-6b13-3fd01e60ed02-out0",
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
            "name": "e150c860-77a0-e016-6b13-3fd01e60ed02-out0",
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
        "id": "b37c4ad4-1998-0f09-ff05-e0433598042b",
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
            "id": "b37c4ad4-1998-0f09-ff05-e0433598042b-in0",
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
            "name": "b37c4ad4-1998-0f09-ff05-e0433598042b-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "b37c4ad4-1998-0f09-ff05-e0433598042b-out0",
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
            "name": "b37c4ad4-1998-0f09-ff05-e0433598042b-out0",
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
    "id": "4286ed0d-035a-23ac-eaf3-fa83875dc9af",
    "x": 287,
    "y": 262,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "05ee11ad-1655-4d67-02a2-95d682715d12",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Add",
    "id": "7b64cd43-7533-46fc-25c8-82fffc22c624",
    "x": 287,
    "y": 172,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Add",
    "composite": "05ee11ad-1655-4d67-02a2-95d682715d12",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.SequenceFrame",
    "id": "add34e94-3e20-de3c-55b9-248d23173ff0",
    "x": 425,
    "y": 132,
    "width": 188,
    "height": 208,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "f8107b3d-bb2d-b9ff-40d4-6dcf97407185"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "f8107b3d-bb2d-b9ff-40d4-6dcf97407185",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "371b92da-d0b5-65dd-ff7a-744afd305f5f",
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
            "id": "371b92da-d0b5-65dd-ff7a-744afd305f5f-in0",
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
            "name": "371b92da-d0b5-65dd-ff7a-744afd305f5f-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "371b92da-d0b5-65dd-ff7a-744afd305f5f-out0",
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
            "name": "371b92da-d0b5-65dd-ff7a-744afd305f5f-out0",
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
    "id": "e5b4eca1-d986-f4e4-8c86-8115420f8f57",
    "x": 525,
    "y": 262,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "add34e94-3e20-de3c-55b9-248d23173ff0",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "ca5d4731-1795-acb5-0b8e-e28768bc3b9e",
    "x": 455,
    "y": 282,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "add34e94-3e20-de3c-55b9-248d23173ff0",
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
    "id": "439efcf7-aff6-826a-69ae-d3d6df8108d6",
    "x": 623,
    "y": 132,
    "width": 188,
    "height": 208,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "f8107b3d-bb2d-b9ff-40d4-6dcf97407185"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "f8107b3d-bb2d-b9ff-40d4-6dcf97407185",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "d770da33-0891-b9aa-dd31-7c3824651175",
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
            "id": "d770da33-0891-b9aa-dd31-7c3824651175-in0",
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
            "name": "d770da33-0891-b9aa-dd31-7c3824651175-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "d770da33-0891-b9aa-dd31-7c3824651175-out0",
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
            "name": "d770da33-0891-b9aa-dd31-7c3824651175-out0",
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
        "id": "4210e6fd-edec-36b1-e3c1-2d758cb84e01",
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
            "id": "4210e6fd-edec-36b1-e3c1-2d758cb84e01-in0",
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
            "name": "4210e6fd-edec-36b1-e3c1-2d758cb84e01-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "4210e6fd-edec-36b1-e3c1-2d758cb84e01-out0",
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
            "name": "4210e6fd-edec-36b1-e3c1-2d758cb84e01-out0",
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
        "id": "63c265af-7c7e-3da0-072a-ea897bee4b1f",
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
            "id": "63c265af-7c7e-3da0-072a-ea897bee4b1f-in0",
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
            "name": "63c265af-7c7e-3da0-072a-ea897bee4b1f-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "63c265af-7c7e-3da0-072a-ea897bee4b1f-out0",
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
            "name": "63c265af-7c7e-3da0-072a-ea897bee4b1f-out0",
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
    "id": "fef79648-9a9f-75dd-efc8-b706e64f595f",
    "x": 683,
    "y": 262,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "439efcf7-aff6-826a-69ae-d3d6df8108d6",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Add",
    "id": "6245f3e4-9020-b0b2-c301-242b32930eed",
    "x": 683,
    "y": 172,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Add",
    "composite": "439efcf7-aff6-826a-69ae-d3d6df8108d6",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HoverConnection",
    "id": "a7955ca3-5317-4c14-3965-f75ca80c2015",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "f9391e90-a040-4dda-9689-2053fe44658a",
      "sourcePortName": "f9391e90-a040-4dda-9689-2053fe44658a-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 859,
        "y": 202
      },
      {
        "x": 911.25,
        "y": 202
      },
      {
        "x": 911.25,
        "y": 153
      },
      {
        "x": 963.5,
        "y": 153
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5ff33b34-edf1-5ed1-224b-2a7ee403f4ef",
      "port": "f9391e90-a040-4dda-9689-2053fe44658a-out0"
    },
    "target": {
      "node": "81ecf597-d001-4693-a95e-ac51844fc22b",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5a4ac76e-2c72-5f21-9f7e-2416f46fa870",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "63c265af-7c7e-3da0-072a-ea897bee4b1f",
      "sourcePortName": "63c265af-7c7e-3da0-072a-ea897bee4b1f-out0",
      "targetTunnel": "e70460bb-2479-51e3-761e-95d604742d3f",
      "targetPortName": "e70460bb-2479-51e3-761e-95d604742d3f-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 826,
        "y": 202
      },
      {
        "x": 846,
        "y": 202
      },
      {
        "x": 846,
        "y": 202
      },
      {
        "x": 799,
        "y": 202
      },
      {
        "x": 799,
        "y": 202
      },
      {
        "x": 819,
        "y": 202
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "439efcf7-aff6-826a-69ae-d3d6df8108d6",
      "port": "63c265af-7c7e-3da0-072a-ea897bee4b1f-out0"
    },
    "target": {
      "node": "8612388b-5594-e106-e055-ab5f90c39f43",
      "port": "e70460bb-2479-51e3-761e-95d604742d3f-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c6532bdc-6422-1997-ceaf-f7da17b0103b",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "63c265af-7c7e-3da0-072a-ea897bee4b1f",
      "targetPortName": "63c265af-7c7e-3da0-072a-ea897bee4b1f-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 763,
        "y": 202
      },
      {
        "x": 796,
        "y": 202
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6245f3e4-9020-b0b2-c301-242b32930eed",
      "port": "out1"
    },
    "target": {
      "node": "439efcf7-aff6-826a-69ae-d3d6df8108d6",
      "port": "63c265af-7c7e-3da0-072a-ea897bee4b1f-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "332a9dc6-ea88-af5e-1468-b5edad1bc708",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "18369646-c134-1390-3524-f6a5b64b3613",
      "targetPortName": "18369646-c134-1390-3524-f6a5b64b3613-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 97.85,
        "y": 232
      },
      {
        "x": 144.425,
        "y": 232
      },
      {
        "x": 144.425,
        "y": 218
      },
      {
        "x": 191,
        "y": 218
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "0dfe7881-c1f9-7959-37cf-fc786d323b65",
      "port": "out1"
    },
    "target": {
      "node": "8612388b-5594-e106-e055-ab5f90c39f43",
      "port": "18369646-c134-1390-3524-f6a5b64b3613-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6c58162a-ffbf-a223-4507-e97d88936828",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "18369646-c134-1390-3524-f6a5b64b3613",
      "sourcePortName": "18369646-c134-1390-3524-f6a5b64b3613-out0",
      "targetTunnel": "e150c860-77a0-e016-6b13-3fd01e60ed02",
      "targetPortName": "e150c860-77a0-e016-6b13-3fd01e60ed02-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 221,
        "y": 218
      },
      {
        "x": 241,
        "y": 218
      },
      {
        "x": 241,
        "y": 218
      },
      {
        "x": 192,
        "y": 218
      },
      {
        "x": 192,
        "y": 218
      },
      {
        "x": 212,
        "y": 218
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8612388b-5594-e106-e055-ab5f90c39f43",
      "port": "18369646-c134-1390-3524-f6a5b64b3613-out0"
    },
    "target": {
      "node": "05ee11ad-1655-4d67-02a2-95d682715d12",
      "port": "e150c860-77a0-e016-6b13-3fd01e60ed02-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a2b903d1-2552-ac41-a58d-ee76a18d1541",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "584cee43-0743-4fc0-122e-d267f5993dae",
      "targetPortName": "584cee43-0743-4fc0-122e-d267f5993dae-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 97.85,
        "y": 232
      },
      {
        "x": 144.425,
        "y": 232
      },
      {
        "x": 144.425,
        "y": 185
      },
      {
        "x": 191,
        "y": 185
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "0dfe7881-c1f9-7959-37cf-fc786d323b65",
      "port": "out1"
    },
    "target": {
      "node": "8612388b-5594-e106-e055-ab5f90c39f43",
      "port": "584cee43-0743-4fc0-122e-d267f5993dae-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d42ef049-91b9-5e36-5c67-aa912b9ced18",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "584cee43-0743-4fc0-122e-d267f5993dae",
      "sourcePortName": "584cee43-0743-4fc0-122e-d267f5993dae-out0",
      "targetTunnel": "691b8bf7-8c60-a803-3644-15e1da62b3b3",
      "targetPortName": "691b8bf7-8c60-a803-3644-15e1da62b3b3-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 221,
        "y": 185
      },
      {
        "x": 241,
        "y": 185
      },
      {
        "x": 241,
        "y": 185
      },
      {
        "x": 192,
        "y": 185
      },
      {
        "x": 192,
        "y": 185
      },
      {
        "x": 212,
        "y": 185
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8612388b-5594-e106-e055-ab5f90c39f43",
      "port": "584cee43-0743-4fc0-122e-d267f5993dae-out0"
    },
    "target": {
      "node": "05ee11ad-1655-4d67-02a2-95d682715d12",
      "port": "691b8bf7-8c60-a803-3644-15e1da62b3b3-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "715eab0d-a099-1b20-ea6a-1e5a6f92b7f5",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "371b92da-d0b5-65dd-ff7a-744afd305f5f",
      "sourcePortName": "371b92da-d0b5-65dd-ff7a-744afd305f5f-out0",
      "targetTunnel": "4210e6fd-edec-36b1-e3c1-2d758cb84e01",
      "targetPortName": "4210e6fd-edec-36b1-e3c1-2d758cb84e01-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 628,
        "y": 218
      },
      {
        "x": 648,
        "y": 218
      },
      {
        "x": 648,
        "y": 218
      },
      {
        "x": 588,
        "y": 218
      },
      {
        "x": 588,
        "y": 218
      },
      {
        "x": 608,
        "y": 218
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "add34e94-3e20-de3c-55b9-248d23173ff0",
      "port": "371b92da-d0b5-65dd-ff7a-744afd305f5f-out0"
    },
    "target": {
      "node": "439efcf7-aff6-826a-69ae-d3d6df8108d6",
      "port": "4210e6fd-edec-36b1-e3c1-2d758cb84e01-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "84350a5a-ef56-6ce4-b055-832c3cf5ad5e",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "4210e6fd-edec-36b1-e3c1-2d758cb84e01",
      "sourcePortName": "4210e6fd-edec-36b1-e3c1-2d758cb84e01-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 638,
        "y": 218
      },
      {
        "x": 683,
        "y": 218.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "439efcf7-aff6-826a-69ae-d3d6df8108d6",
      "port": "4210e6fd-edec-36b1-e3c1-2d758cb84e01-out0"
    },
    "target": {
      "node": "6245f3e4-9020-b0b2-c301-242b32930eed",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "86689eda-659e-764d-568b-612444169560",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "b37c4ad4-1998-0f09-ff05-e0433598042b",
      "sourcePortName": "b37c4ad4-1998-0f09-ff05-e0433598042b-out0",
      "targetTunnel": "d770da33-0891-b9aa-dd31-7c3824651175",
      "targetPortName": "d770da33-0891-b9aa-dd31-7c3824651175-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 430,
        "y": 202
      },
      {
        "x": 519,
        "y": 202
      },
      {
        "x": 519,
        "y": 185
      },
      {
        "x": 608,
        "y": 185
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "05ee11ad-1655-4d67-02a2-95d682715d12",
      "port": "b37c4ad4-1998-0f09-ff05-e0433598042b-out0"
    },
    "target": {
      "node": "439efcf7-aff6-826a-69ae-d3d6df8108d6",
      "port": "d770da33-0891-b9aa-dd31-7c3824651175-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ef5e59a8-23fc-01ae-1396-31faab5b934d",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "d770da33-0891-b9aa-dd31-7c3824651175",
      "sourcePortName": "d770da33-0891-b9aa-dd31-7c3824651175-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 638,
        "y": 185
      },
      {
        "x": 660.5,
        "y": 185
      },
      {
        "x": 660.5,
        "y": 185.9999998
      },
      {
        "x": 683,
        "y": 185.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "439efcf7-aff6-826a-69ae-d3d6df8108d6",
      "port": "d770da33-0891-b9aa-dd31-7c3824651175-out0"
    },
    "target": {
      "node": "6245f3e4-9020-b0b2-c301-242b32930eed",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3d899d30-7b0e-afea-5332-ef7b1c8e327b",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "371b92da-d0b5-65dd-ff7a-744afd305f5f",
      "targetPortName": "371b92da-d0b5-65dd-ff7a-744afd305f5f-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 472.85,
        "y": 294
      },
      {
        "x": 535.425,
        "y": 294
      },
      {
        "x": 535.425,
        "y": 218
      },
      {
        "x": 598,
        "y": 218
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "ca5d4731-1795-acb5-0b8e-e28768bc3b9e",
      "port": "out1"
    },
    "target": {
      "node": "add34e94-3e20-de3c-55b9-248d23173ff0",
      "port": "371b92da-d0b5-65dd-ff7a-744afd305f5f-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "af623471-7692-8f7c-41ce-4d28af565ce1",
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
        "x": 367,
        "y": 202
      },
      {
        "x": 387,
        "y": 202
      },
      {
        "x": 387,
        "y": 245.5
      },
      {
        "x": 266.5,
        "y": 245.5
      },
      {
        "x": 266.5,
        "y": 289
      },
      {
        "x": 286.5,
        "y": 289
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7b64cd43-7533-46fc-25c8-82fffc22c624",
      "port": "out1"
    },
    "target": {
      "node": "4286ed0d-035a-23ac-eaf3-fa83875dc9af",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d610aea1-b147-a4d4-6d8b-2ca2d6093da8",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "691b8bf7-8c60-a803-3644-15e1da62b3b3",
      "sourcePortName": "691b8bf7-8c60-a803-3644-15e1da62b3b3-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 242,
        "y": 185
      },
      {
        "x": 264.5,
        "y": 185
      },
      {
        "x": 264.5,
        "y": 185.9999998
      },
      {
        "x": 287,
        "y": 185.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "05ee11ad-1655-4d67-02a2-95d682715d12",
      "port": "691b8bf7-8c60-a803-3644-15e1da62b3b3-out0"
    },
    "target": {
      "node": "7b64cd43-7533-46fc-25c8-82fffc22c624",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0f3b09e4-abb6-2e98-38d3-ce44ed77e008",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "e150c860-77a0-e016-6b13-3fd01e60ed02",
      "sourcePortName": "e150c860-77a0-e016-6b13-3fd01e60ed02-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 242,
        "y": 218
      },
      {
        "x": 287,
        "y": 218.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "05ee11ad-1655-4d67-02a2-95d682715d12",
      "port": "e150c860-77a0-e016-6b13-3fd01e60ed02-out0"
    },
    "target": {
      "node": "7b64cd43-7533-46fc-25c8-82fffc22c624",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a8120630-be94-ff44-3088-ab51370f087d",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "b37c4ad4-1998-0f09-ff05-e0433598042b",
      "targetPortName": "b37c4ad4-1998-0f09-ff05-e0433598042b-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 367,
        "y": 202
      },
      {
        "x": 400,
        "y": 202
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7b64cd43-7533-46fc-25c8-82fffc22c624",
      "port": "out1"
    },
    "target": {
      "node": "05ee11ad-1655-4d67-02a2-95d682715d12",
      "port": "b37c4ad4-1998-0f09-ff05-e0433598042b-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a9ff647c-48e5-7c78-aea4-39017d4f6399",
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
        "x": 472.85,
        "y": 294
      },
      {
        "x": 498.675,
        "y": 294
      },
      {
        "x": 498.675,
        "y": 289
      },
      {
        "x": 524.5,
        "y": 289
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "ca5d4731-1795-acb5-0b8e-e28768bc3b9e",
      "port": "out1"
    },
    "target": {
      "node": "e5b4eca1-d986-f4e4-8c86-8115420f8f57",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7498b36c-6018-5671-0e88-1421ff9ffd2e",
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
        "x": 763,
        "y": 202
      },
      {
        "x": 783,
        "y": 202
      },
      {
        "x": 783,
        "y": 245.5
      },
      {
        "x": 662.5,
        "y": 245.5
      },
      {
        "x": 662.5,
        "y": 289
      },
      {
        "x": 682.5,
        "y": 289
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6245f3e4-9020-b0b2-c301-242b32930eed",
      "port": "out1"
    },
    "target": {
      "node": "fef79648-9a9f-75dd-efc8-b706e64f595f",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "48f6aaec-c6af-e5fd-4124-50c6fe48d78f",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "e70460bb-2479-51e3-761e-95d604742d3f",
      "sourcePortName": "e70460bb-2479-51e3-761e-95d604742d3f-out0",
      "targetTunnel": "f9391e90-a040-4dda-9689-2053fe44658a",
      "targetPortName": "f9391e90-a040-4dda-9689-2053fe44658a-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 849,
        "y": 202
      },
      {
        "x": 869,
        "y": 202
      },
      {
        "x": 869,
        "y": 202
      },
      {
        "x": 809,
        "y": 202
      },
      {
        "x": 809,
        "y": 202
      },
      {
        "x": 829,
        "y": 202
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8612388b-5594-e106-e055-ab5f90c39f43",
      "port": "e70460bb-2479-51e3-761e-95d604742d3f-out0"
    },
    "target": {
      "node": "5ff33b34-edf1-5ed1-224b-2a7ee403f4ef",
      "port": "f9391e90-a040-4dda-9689-2053fe44658a-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "297e42fa-d48a-f129-8ead-f2120951b7f6",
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
        "x": 908.85751953125,
        "y": 318
      },
      {
        "x": 936.178759765625,
        "y": 318
      },
      {
        "x": 936.178759765625,
        "y": 313
      },
      {
        "x": 963.5,
        "y": 313
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "abda03d4-35a2-46f6-0c31-af151b9aae79",
      "port": "out1"
    },
    "target": {
      "node": "0f8d0e85-2b00-77c5-0547-868a10159b46",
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
