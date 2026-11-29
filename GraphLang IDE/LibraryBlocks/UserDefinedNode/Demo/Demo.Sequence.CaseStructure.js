Demo.Sequence.CaseStructure = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.Sequence.CaseStructure',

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
        shape = this.canvas.paper.text(0,0,'Case');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Case","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

/**
 *  Validation schematic for GraphLang.Shapes.Basic.Loop2.Sequence (flat sequence, frames run from left to right,
 *  wires crossing frame border use tunnels same as loops).
 *  FOR LOOP (count 3) -> CASE STRUCTURE (selector = iteration index) -> sequence in case "2".
 *      i = 0: no case matches, nothing printed
 *      i = 1: case "1" prints 111 and passes 111 into case right tunnel
 *      i = 2: case "2" contains sequence fed by constant 5 through case and frame left tunnels, prints 10 3 13,
 *             result 13 goes out through frame, case and loop right tunnels
 *      after loop last value is printed
 *  Expected output: 111 10 3 13 13
 */
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.ForLoop",
    "id": "62e8bb42-547c-8cfd-f6b7-4754cd44ec65",
    "x": 100,
    "y": 60,
    "width": 1400,
    "height": 450,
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
        "id": "b28aa882-313e-8e51-453d-ba613f2a9cc3",
        "x": 672.4892578125,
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
        "id": "f2a2baf5-9953-9e8f-7a1f-3616fa12bf7d",
        "x": 1385,
        "y": 219.5,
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
            "id": "f2a2baf5-9953-9e8f-7a1f-3616fa12bf7d-in0",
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
            "name": "f2a2baf5-9953-9e8f-7a1f-3616fa12bf7d-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "f2a2baf5-9953-9e8f-7a1f-3616fa12bf7d-out0",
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
            "name": "f2a2baf5-9953-9e8f-7a1f-3616fa12bf7d-out0",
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
        "locatorY": 48.77777777777778
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "daee78ca-ce90-3858-f380-8850db3e2025",
    "x": 150,
    "y": 270,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "62e8bb42-547c-8cfd-f6b7-4754cd44ec65",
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
    "type": "GraphLang.Shapes.Basic.Loop2.Multilayered3",
    "id": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
    "x": 250,
    "y": 120,
    "width": 1000,
    "height": 330,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": false,
      "isMultilayered": true,
      "activeLayer": 0
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_Multilayered3",
    "composite": "62e8bb42-547c-8cfd-f6b7-4754cd44ec65",
    "ports": [
      {
        "type": "GraphLang.InputPort",
        "id": "c5c3443a-aad0-a7a2-e5ff-90da19dfd35c",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "allowMultipleConnections": false,
          "connectionMandatory": false
        },
        "cssClass": "GraphLang_InputPort",
        "bgColor": "#00FF00",
        "color": "#1B1B1B",
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 20,
        "name": "layerSelector",
        "locatorX": -0.7,
        "locatorY": 17
      }
    ],
    "bgColor": "#F0F0F0",
    "color": "#333333",
    "stroke": 2,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "9ac6d687-2c9f-6f87-5aa2-a52a131c8c32",
        "x": -15,
        "y": 154.5,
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
            "id": "9ac6d687-2c9f-6f87-5aa2-a52a131c8c32-in0",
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
            "name": "9ac6d687-2c9f-6f87-5aa2-a52a131c8c32-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "9ac6d687-2c9f-6f87-5aa2-a52a131c8c32-out0",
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
            "name": "9ac6d687-2c9f-6f87-5aa2-a52a131c8c32-out0",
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
        "locatorY": 46.81818181818182
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "8c2aa395-f2ab-9b82-3ef6-d45a8c91e236",
        "x": -15,
        "y": 154.5,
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
            "id": "8c2aa395-f2ab-9b82-3ef6-d45a8c91e236-in0",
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
            "name": "8c2aa395-f2ab-9b82-3ef6-d45a8c91e236-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "8c2aa395-f2ab-9b82-3ef6-d45a8c91e236-out0",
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
            "name": "8c2aa395-f2ab-9b82-3ef6-d45a8c91e236-out0",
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
        "locatorY": 46.81818181818182
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "ce1e76da-6812-4e03-c374-453f6ea34628",
        "x": 985,
        "y": 118.49999999999999,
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
            "id": "ce1e76da-6812-4e03-c374-453f6ea34628-in0",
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
            "name": "ce1e76da-6812-4e03-c374-453f6ea34628-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "ce1e76da-6812-4e03-c374-453f6ea34628-out0",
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
            "name": "ce1e76da-6812-4e03-c374-453f6ea34628-out0",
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
        "locatorY": 35.90909090909091
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "8775832c-3f0c-2e8a-546a-a7eb106008d7",
    "x": 20,
    "y": 80,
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
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_fbe69896-d93a-460b-b8c8-67c05f6fde55_jailhouseLayer1",
    "x": 255,
    "y": 125,
    "width": 990,
    "height": 320,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
      "layerText": "2"
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
    "ports": [],
    "bgColor": "#EA7229",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.Sequence",
    "id": "41ae7c2d-3d37-23a6-8c4b-cf0ef85d3d4f",
    "x": 370,
    "y": 170,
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
    "composite": "multilayered_fbe69896-d93a-460b-b8c8-67c05f6fde55_jailhouseLayer1",
    "bgColor": "#D8C8A8",
    "color": "#8A6D3B",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.SequenceFrame",
    "id": "fbb3b8f2-ac45-2d36-0945-68d8c84cf621",
    "x": 376,
    "y": 176,
    "width": 188,
    "height": 208,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "41ae7c2d-3d37-23a6-8c4b-cf0ef85d3d4f"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "41ae7c2d-3d37-23a6-8c4b-cf0ef85d3d4f",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "46872af3-5e49-3762-2308-137c5348688d",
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
            "id": "46872af3-5e49-3762-2308-137c5348688d-in0",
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
            "name": "46872af3-5e49-3762-2308-137c5348688d-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "46872af3-5e49-3762-2308-137c5348688d-out0",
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
            "name": "46872af3-5e49-3762-2308-137c5348688d-out0",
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
        "id": "49668dd3-bb72-580a-567f-31c656df2d5c",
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
            "id": "49668dd3-bb72-580a-567f-31c656df2d5c-in0",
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
            "name": "49668dd3-bb72-580a-567f-31c656df2d5c-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "49668dd3-bb72-580a-567f-31c656df2d5c-out0",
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
            "name": "49668dd3-bb72-580a-567f-31c656df2d5c-out0",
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
        "id": "389ff76f-19ca-ff28-3a56-7e2617909bd0",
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
            "id": "389ff76f-19ca-ff28-3a56-7e2617909bd0-in0",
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
            "name": "389ff76f-19ca-ff28-3a56-7e2617909bd0-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "389ff76f-19ca-ff28-3a56-7e2617909bd0-out0",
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
            "name": "389ff76f-19ca-ff28-3a56-7e2617909bd0-out0",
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
    "id": "fc9c8bc4-f9dd-bdd2-8a21-58cc92ebfc27",
    "x": 436,
    "y": 306,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "fbb3b8f2-ac45-2d36-0945-68d8c84cf621",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Add",
    "id": "180bc5d7-0d1a-ebc5-8e45-4b4a491f2573",
    "x": 436,
    "y": 216,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Add",
    "composite": "fbb3b8f2-ac45-2d36-0945-68d8c84cf621",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.SequenceFrame",
    "id": "796ed6f9-631d-ba3b-4994-89ee806de9af",
    "x": 574,
    "y": 176,
    "width": 188,
    "height": 208,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "41ae7c2d-3d37-23a6-8c4b-cf0ef85d3d4f"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "41ae7c2d-3d37-23a6-8c4b-cf0ef85d3d4f",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "a2140bc3-9d4c-6a72-3419-266c1ebac13a",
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
            "id": "a2140bc3-9d4c-6a72-3419-266c1ebac13a-in0",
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
            "name": "a2140bc3-9d4c-6a72-3419-266c1ebac13a-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "a2140bc3-9d4c-6a72-3419-266c1ebac13a-out0",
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
            "name": "a2140bc3-9d4c-6a72-3419-266c1ebac13a-out0",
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
    "id": "2b6ea5d6-de13-f251-bdba-be46d2488469",
    "x": 674,
    "y": 306,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "796ed6f9-631d-ba3b-4994-89ee806de9af",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "1d7d4b50-f17f-019e-876f-8522428d7726",
    "x": 604,
    "y": 326,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "796ed6f9-631d-ba3b-4994-89ee806de9af",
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
    "id": "910dee61-0d78-b338-8f26-1b8dc6155ba4",
    "x": 772,
    "y": 176,
    "width": 188,
    "height": 208,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "41ae7c2d-3d37-23a6-8c4b-cf0ef85d3d4f"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "41ae7c2d-3d37-23a6-8c4b-cf0ef85d3d4f",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "8e25e213-d233-ae91-fff4-99666d169196",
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
            "id": "8e25e213-d233-ae91-fff4-99666d169196-in0",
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
            "name": "8e25e213-d233-ae91-fff4-99666d169196-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "8e25e213-d233-ae91-fff4-99666d169196-out0",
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
            "name": "8e25e213-d233-ae91-fff4-99666d169196-out0",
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
        "id": "1e9a6774-71d8-061d-ad58-60189bec9616",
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
            "id": "1e9a6774-71d8-061d-ad58-60189bec9616-in0",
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
            "name": "1e9a6774-71d8-061d-ad58-60189bec9616-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "1e9a6774-71d8-061d-ad58-60189bec9616-out0",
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
            "name": "1e9a6774-71d8-061d-ad58-60189bec9616-out0",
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
        "id": "d1a52d9e-cf80-d334-9eb7-b0bc4f9e6f2b",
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
            "id": "d1a52d9e-cf80-d334-9eb7-b0bc4f9e6f2b-in0",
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
            "name": "d1a52d9e-cf80-d334-9eb7-b0bc4f9e6f2b-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "d1a52d9e-cf80-d334-9eb7-b0bc4f9e6f2b-out0",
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
            "name": "d1a52d9e-cf80-d334-9eb7-b0bc4f9e6f2b-out0",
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
    "id": "58686a55-7dba-47a7-b991-6bea59aa5f99",
    "x": 832,
    "y": 306,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "910dee61-0d78-b338-8f26-1b8dc6155ba4",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Add",
    "id": "c6515531-3789-00ca-22ae-5fff0974dc3c",
    "x": 832,
    "y": 216,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Add",
    "composite": "910dee61-0d78-b338-8f26-1b8dc6155ba4",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "4867b449-e25b-15e9-6df6-b3d6f47f0815",
    "x": 1600,
    "y": 260,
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
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_fbe69896-d93a-460b-b8c8-67c05f6fde55_jailhouseLayer0",
    "x": 255,
    "y": 125,
    "width": 990,
    "height": 320,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
      "layerText": "1"
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
    "ports": [],
    "bgColor": "#BD2AB4",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "78c8a6c6-7add-853e-642c-47e965420527",
    "x": 750,
    "y": 180,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "multilayered_fbe69896-d93a-460b-b8c8-67c05f6fde55_jailhouseLayer0",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "97467e38-8bea-c9d2-94ff-b77e32d4ae57",
    "x": 650,
    "y": 270,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "multilayered_fbe69896-d93a-460b-b8c8-67c05f6fde55_jailhouseLayer0",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "111",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HoverConnection",
    "id": "9433b3d1-6b95-d481-d9cd-286df87fc205",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "ce1e76da-6812-4e03-c374-453f6ea34628",
      "sourcePortName": "ce1e76da-6812-4e03-c374-453f6ea34628-out0",
      "targetTunnel": "f2a2baf5-9953-9e8f-7a1f-3616fa12bf7d",
      "targetPortName": "f2a2baf5-9953-9e8f-7a1f-3616fa12bf7d-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 1265,
        "y": 246
      },
      {
        "x": 1375,
        "y": 246
      },
      {
        "x": 1375,
        "y": 287
      },
      {
        "x": 1485,
        "y": 287
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
      "port": "ce1e76da-6812-4e03-c374-453f6ea34628-out0"
    },
    "target": {
      "node": "62e8bb42-547c-8cfd-f6b7-4754cd44ec65",
      "port": "f2a2baf5-9953-9e8f-7a1f-3616fa12bf7d-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3aa0ef06-f061-bd2c-5010-1592aeba2ce3",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "8c2aa395-f2ab-9b82-3ef6-d45a8c91e236",
      "targetPortName": "8c2aa395-f2ab-9b82-3ef6-d45a8c91e236-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 167.85,
        "y": 282
      },
      {
        "x": 235,
        "y": 282
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "daee78ca-ce90-3858-f380-8850db3e2025",
      "port": "out1"
    },
    "target": {
      "node": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
      "port": "8c2aa395-f2ab-9b82-3ef6-d45a8c91e236-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e3b9083c-9917-e013-c2c6-5db4357c8580",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "8c2aa395-f2ab-9b82-3ef6-d45a8c91e236",
      "sourcePortName": "8c2aa395-f2ab-9b82-3ef6-d45a8c91e236-out0",
      "targetTunnel": "49668dd3-bb72-580a-567f-31c656df2d5c",
      "targetPortName": "49668dd3-bb72-580a-567f-31c656df2d5c-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 265,
        "y": 282
      },
      {
        "x": 313,
        "y": 282
      },
      {
        "x": 313,
        "y": 262
      },
      {
        "x": 361,
        "y": 262
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
      "port": "8c2aa395-f2ab-9b82-3ef6-d45a8c91e236-out0"
    },
    "target": {
      "node": "fbb3b8f2-ac45-2d36-0945-68d8c84cf621",
      "port": "49668dd3-bb72-580a-567f-31c656df2d5c-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "29c560c7-c7c2-956d-04cb-69b47fd430c1",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "9ac6d687-2c9f-6f87-5aa2-a52a131c8c32",
      "targetPortName": "9ac6d687-2c9f-6f87-5aa2-a52a131c8c32-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 167.85,
        "y": 282
      },
      {
        "x": 235,
        "y": 282
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "daee78ca-ce90-3858-f380-8850db3e2025",
      "port": "out1"
    },
    "target": {
      "node": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
      "port": "9ac6d687-2c9f-6f87-5aa2-a52a131c8c32-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "fbb4cf27-7ee9-1195-1866-a11d23bb366f",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "9ac6d687-2c9f-6f87-5aa2-a52a131c8c32",
      "sourcePortName": "9ac6d687-2c9f-6f87-5aa2-a52a131c8c32-out0",
      "targetTunnel": "46872af3-5e49-3762-2308-137c5348688d",
      "targetPortName": "46872af3-5e49-3762-2308-137c5348688d-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 265,
        "y": 282
      },
      {
        "x": 313,
        "y": 282
      },
      {
        "x": 313,
        "y": 229
      },
      {
        "x": 361,
        "y": 229
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
      "port": "9ac6d687-2c9f-6f87-5aa2-a52a131c8c32-out0"
    },
    "target": {
      "node": "fbb3b8f2-ac45-2d36-0945-68d8c84cf621",
      "port": "46872af3-5e49-3762-2308-137c5348688d-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "63bcfe92-a046-1382-f764-4f8e15aa9213",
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
        "x": 912,
        "y": 246
      },
      {
        "x": 932,
        "y": 246
      },
      {
        "x": 932,
        "y": 289.5
      },
      {
        "x": 811.5,
        "y": 289.5
      },
      {
        "x": 811.5,
        "y": 333
      },
      {
        "x": 831.5,
        "y": 333
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c6515531-3789-00ca-22ae-5fff0974dc3c",
      "port": "out1"
    },
    "target": {
      "node": "58686a55-7dba-47a7-b991-6bea59aa5f99",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b1294364-5eaf-0ad2-403c-606498a0acde",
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
        "x": 621.85,
        "y": 338
      },
      {
        "x": 647.675,
        "y": 338
      },
      {
        "x": 647.675,
        "y": 333
      },
      {
        "x": 673.5,
        "y": 333
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "1d7d4b50-f17f-019e-876f-8522428d7726",
      "port": "out1"
    },
    "target": {
      "node": "2b6ea5d6-de13-f251-bdba-be46d2488469",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9484f08a-1b41-9d85-c22a-2397baddadcc",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "389ff76f-19ca-ff28-3a56-7e2617909bd0",
      "targetPortName": "389ff76f-19ca-ff28-3a56-7e2617909bd0-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 516,
        "y": 246
      },
      {
        "x": 549,
        "y": 246
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "180bc5d7-0d1a-ebc5-8e45-4b4a491f2573",
      "port": "out1"
    },
    "target": {
      "node": "fbb3b8f2-ac45-2d36-0945-68d8c84cf621",
      "port": "389ff76f-19ca-ff28-3a56-7e2617909bd0-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ea63e6e5-c012-19d2-31b5-3e22b494e8cf",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "49668dd3-bb72-580a-567f-31c656df2d5c",
      "sourcePortName": "49668dd3-bb72-580a-567f-31c656df2d5c-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 391,
        "y": 262
      },
      {
        "x": 436,
        "y": 262.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fbb3b8f2-ac45-2d36-0945-68d8c84cf621",
      "port": "49668dd3-bb72-580a-567f-31c656df2d5c-out0"
    },
    "target": {
      "node": "180bc5d7-0d1a-ebc5-8e45-4b4a491f2573",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5d6d8d96-6be2-c647-a0ed-47201dc36dee",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "46872af3-5e49-3762-2308-137c5348688d",
      "sourcePortName": "46872af3-5e49-3762-2308-137c5348688d-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 391,
        "y": 229
      },
      {
        "x": 413.5,
        "y": 229
      },
      {
        "x": 413.5,
        "y": 229.9999998
      },
      {
        "x": 436,
        "y": 229.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fbb3b8f2-ac45-2d36-0945-68d8c84cf621",
      "port": "46872af3-5e49-3762-2308-137c5348688d-out0"
    },
    "target": {
      "node": "180bc5d7-0d1a-ebc5-8e45-4b4a491f2573",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "24f5c664-39a8-3163-8418-367caef8d637",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceMultilayered": "62e8bb42-547c-8cfd-f6b7-4754cd44ec65",
      "sourcePortName": "iterationTerminalOutput"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 128,
        "y": 105
      },
      {
        "x": 188.65,
        "y": 105
      },
      {
        "x": 188.65,
        "y": 137
      },
      {
        "x": 249.3,
        "y": 137
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "62e8bb42-547c-8cfd-f6b7-4754cd44ec65",
      "port": "iterationTerminalOutput"
    },
    "target": {
      "node": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
      "port": "layerSelector"
    }
  },
  {
    "type": "HoverConnection",
    "id": "fdfe73b5-0617-acd0-2fbf-9c748b1095c1",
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
        "x": 37.85,
        "y": 92
      },
      {
        "x": 64.025,
        "y": 92
      },
      {
        "x": 64.025,
        "y": 105
      },
      {
        "x": 90.2,
        "y": 105
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "8775832c-3f0c-2e8a-546a-a7eb106008d7",
      "port": "out1"
    },
    "target": {
      "node": "62e8bb42-547c-8cfd-f6b7-4754cd44ec65",
      "port": "iterationTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "db6bfd0c-ac37-8eb2-4a3d-5001034c1655",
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
        "x": 516,
        "y": 246
      },
      {
        "x": 536,
        "y": 246
      },
      {
        "x": 536,
        "y": 289.5
      },
      {
        "x": 415.5,
        "y": 289.5
      },
      {
        "x": 415.5,
        "y": 333
      },
      {
        "x": 435.5,
        "y": 333
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "180bc5d7-0d1a-ebc5-8e45-4b4a491f2573",
      "port": "out1"
    },
    "target": {
      "node": "fc9c8bc4-f9dd-bdd2-8a21-58cc92ebfc27",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a36dbed8-3c54-37af-089e-1088467b9d3e",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "a2140bc3-9d4c-6a72-3419-266c1ebac13a",
      "targetPortName": "a2140bc3-9d4c-6a72-3419-266c1ebac13a-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 621.85,
        "y": 338
      },
      {
        "x": 684.425,
        "y": 338
      },
      {
        "x": 684.425,
        "y": 262
      },
      {
        "x": 747,
        "y": 262
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "1d7d4b50-f17f-019e-876f-8522428d7726",
      "port": "out1"
    },
    "target": {
      "node": "796ed6f9-631d-ba3b-4994-89ee806de9af",
      "port": "a2140bc3-9d4c-6a72-3419-266c1ebac13a-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "32e9eea7-2cda-648a-1b3f-c1dd52ecae56",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "8e25e213-d233-ae91-fff4-99666d169196",
      "sourcePortName": "8e25e213-d233-ae91-fff4-99666d169196-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 787,
        "y": 229
      },
      {
        "x": 809.5,
        "y": 229
      },
      {
        "x": 809.5,
        "y": 229.9999998
      },
      {
        "x": 832,
        "y": 229.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "910dee61-0d78-b338-8f26-1b8dc6155ba4",
      "port": "8e25e213-d233-ae91-fff4-99666d169196-out0"
    },
    "target": {
      "node": "c6515531-3789-00ca-22ae-5fff0974dc3c",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7ff180d2-0365-1b09-ad54-e48a684169a6",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "389ff76f-19ca-ff28-3a56-7e2617909bd0",
      "sourcePortName": "389ff76f-19ca-ff28-3a56-7e2617909bd0-out0",
      "targetTunnel": "8e25e213-d233-ae91-fff4-99666d169196",
      "targetPortName": "8e25e213-d233-ae91-fff4-99666d169196-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 579,
        "y": 246
      },
      {
        "x": 668,
        "y": 246
      },
      {
        "x": 668,
        "y": 229
      },
      {
        "x": 757,
        "y": 229
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "fbb3b8f2-ac45-2d36-0945-68d8c84cf621",
      "port": "389ff76f-19ca-ff28-3a56-7e2617909bd0-out0"
    },
    "target": {
      "node": "910dee61-0d78-b338-8f26-1b8dc6155ba4",
      "port": "8e25e213-d233-ae91-fff4-99666d169196-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "65886570-97f0-bab5-64c3-ad8bab4ec855",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "1e9a6774-71d8-061d-ad58-60189bec9616",
      "sourcePortName": "1e9a6774-71d8-061d-ad58-60189bec9616-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 787,
        "y": 262
      },
      {
        "x": 832,
        "y": 262.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "910dee61-0d78-b338-8f26-1b8dc6155ba4",
      "port": "1e9a6774-71d8-061d-ad58-60189bec9616-out0"
    },
    "target": {
      "node": "c6515531-3789-00ca-22ae-5fff0974dc3c",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "cb83e2a8-1139-d381-efdc-41fff5f26d4a",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "a2140bc3-9d4c-6a72-3419-266c1ebac13a",
      "sourcePortName": "a2140bc3-9d4c-6a72-3419-266c1ebac13a-out0",
      "targetTunnel": "1e9a6774-71d8-061d-ad58-60189bec9616",
      "targetPortName": "1e9a6774-71d8-061d-ad58-60189bec9616-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 777,
        "y": 262
      },
      {
        "x": 797,
        "y": 262
      },
      {
        "x": 797,
        "y": 262
      },
      {
        "x": 737,
        "y": 262
      },
      {
        "x": 737,
        "y": 262
      },
      {
        "x": 757,
        "y": 262
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "796ed6f9-631d-ba3b-4994-89ee806de9af",
      "port": "a2140bc3-9d4c-6a72-3419-266c1ebac13a-out0"
    },
    "target": {
      "node": "910dee61-0d78-b338-8f26-1b8dc6155ba4",
      "port": "1e9a6774-71d8-061d-ad58-60189bec9616-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c498e6f5-b3cc-8048-dcaf-1905a8c2d0c5",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "d1a52d9e-cf80-d334-9eb7-b0bc4f9e6f2b",
      "targetPortName": "d1a52d9e-cf80-d334-9eb7-b0bc4f9e6f2b-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 912,
        "y": 246
      },
      {
        "x": 945,
        "y": 246
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c6515531-3789-00ca-22ae-5fff0974dc3c",
      "port": "out1"
    },
    "target": {
      "node": "910dee61-0d78-b338-8f26-1b8dc6155ba4",
      "port": "d1a52d9e-cf80-d334-9eb7-b0bc4f9e6f2b-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a3c66475-348e-8b2e-5aad-6f09b96b5ca3",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "f2a2baf5-9953-9e8f-7a1f-3616fa12bf7d",
      "sourcePortName": "f2a2baf5-9953-9e8f-7a1f-3616fa12bf7d-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 1515,
        "y": 287
      },
      {
        "x": 1599.5,
        "y": 287
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "62e8bb42-547c-8cfd-f6b7-4754cd44ec65",
      "port": "f2a2baf5-9953-9e8f-7a1f-3616fa12bf7d-out0"
    },
    "target": {
      "node": "4867b449-e25b-15e9-6df6-b3d6f47f0815",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "983413ba-b8b6-6903-0502-8d251f8cf148",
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
        "x": 679.6625,
        "y": 282
      },
      {
        "x": 714.58125,
        "y": 282
      },
      {
        "x": 714.58125,
        "y": 207
      },
      {
        "x": 749.5,
        "y": 207
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "97467e38-8bea-c9d2-94ff-b77e32d4ae57",
      "port": "out1"
    },
    "target": {
      "node": "78c8a6c6-7add-853e-642c-47e965420527",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8e6033ba-5d80-36f6-009c-e1e0b5ef4b89",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "d1a52d9e-cf80-d334-9eb7-b0bc4f9e6f2b",
      "sourcePortName": "d1a52d9e-cf80-d334-9eb7-b0bc4f9e6f2b-out0",
      "targetTunnel": "ce1e76da-6812-4e03-c374-453f6ea34628",
      "targetPortName": "ce1e76da-6812-4e03-c374-453f6ea34628-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 975,
        "y": 246
      },
      {
        "x": 1235,
        "y": 246
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "910dee61-0d78-b338-8f26-1b8dc6155ba4",
      "port": "d1a52d9e-cf80-d334-9eb7-b0bc4f9e6f2b-out0"
    },
    "target": {
      "node": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
      "port": "ce1e76da-6812-4e03-c374-453f6ea34628-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "4752cbe4-2ac5-2593-1649-76e820b297fa",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "ce1e76da-6812-4e03-c374-453f6ea34628",
      "targetPortName": "ce1e76da-6812-4e03-c374-453f6ea34628-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 679.6625,
        "y": 282
      },
      {
        "x": 957.33125,
        "y": 282
      },
      {
        "x": 957.33125,
        "y": 246
      },
      {
        "x": 1235,
        "y": 246
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "97467e38-8bea-c9d2-94ff-b77e32d4ae57",
      "port": "out1"
    },
    "target": {
      "node": "fbe69896-d93a-460b-b8c8-67c05f6fde55",
      "port": "ce1e76da-6812-4e03-c374-453f6ea34628-in0"
    }
  }
],

setPersistentAttributes: function(memento){
    var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
    this._super(memento);
    this.setDimension(symbolWidth, symbolHeight);
},

symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAQAElEQVR4AeydCWwVVRfHzxRQFAGDiigoEVAUowQkLFJNFJegCSKLMeICRmJQ2wDyqRETJRHUoIhthCiiKBJlUaFEUEExCgaBgiiyuCCKgAvIJpqw9evv4n1M21f66Jt5b+6803Dm3rlz13P+PffMmXJuXpn+KAdC5ECe6I9yIEQOKMBCZK52LaIAUxSEygEFWKjs1c4VYIqBUDmgAAuVvSF27kjXaQGsQ4cOohR/HqSD5bQAls7A2jY3OBAIwFatWiVK8eNBEL8CgQAsiIloH/HkgAIsnnKNzKoUYJERRTwnogCrIlctCJIDCrAgual9VeGAAqwKS7QgSA4owILkpvZVhQMKsCos0YIgORAbgOHoPe200+Skk06qQo0aNZIePXrI/Pnz5dChQ0HyT/uqgQOxAZhdJyC744475O67707Q5ZdfLkuXLpU+ffrIsGHD5MCBA7a6piFzIJMAC3kpR7pv166djBs3Tl588cUEffDBB7Jx40bp3r27TJo0SSZMmHCksl5D50DsAFYdx84880x56aWXpFmzZlJUVCSbNm2qrqqWB8iBnAEYPGvVqpX07t1btm7dKmvWrKEoQVu2bJH77rtPsNew48466yx57LHHZN++fYk6ZO655x657rrrzMf9m2++WRo0aGBsvmuuuUa+//572blzpxQUFCT6yc/Pl2+++YamCSorKzP2YNeuXU1bxmvfvr288847sbMRcwpgnudJly5djKCXL19uUi4rV6405W+++aYMHjxY3njjDbnhhhvkueeek/79+8vu3bupliCABLiw5SZPniyDBg2SJUuWSL9+/aRnz54GaC+//LIMGTLEAHHgwIHy559/mvaA6/nnnzf2IO3Hjx8vEydONEC7/fbbZeTIkbGyEXMKYEi4YcOGJILGIvPvv//K6NGjhfTjjz9OgArgTJ06VT799FMpLi6maoJ+++03A5A5c+bIrbfearZcNON3330nrVu3lrlz55pybMERI0bIunXrElps2bJlMmrUKLnqqqvkk08+kXvvvVcA4KJFi4x2ZazPPvssMZbrmZwDGDYYW5IV3Pr16w2I+vbtK506dbLFJmXb4y92cW/s2rXLlHGpW7eu0VZ16tThVri3bW+55RapV6+eKefSsWNHQWsBYO5nzJghhw8fNttv48aNKTLEnNha8/LyZNasWaYsDpecAxjaxwobAWKP/fPPP7J//36ZPXu2vPfeewlasGCBsYnQdthW1IdOOOEEs6WR9xMgadGihb/IgM8WYM+hzZo2bSotW7a0xYkUGxHb78cff5S///47UZ71TBoTyEujrZNN9+7da+Z9wQUXmBQNRmb69Oly2223VaA777xTVq9eLbTxazB8bQCBdn7yPE/QQFLND5rs4MGDguaDqqkWq+KcAhgCxu5BgvjLSNu0aUNi7Cw0WzLasWOH+c8tpmIaF8/zjEbjawKURlfONM0pgLE9zZs3T9q2bSudO3c2QjrjjDOM0DG+AaAp/O+C1rryyivNZyZA9l9xrRNcGhdddJFs27ZNNmzYUKUfnME840XhlFNOqfLcxYKcARh2VGFhoQCU+++/X7CDENill14q3bp1Mz4oPidRBgG2t956S3BnUKdJkyYUp032JeDZZ5+t4P5Ac/IGiWbDBZL2QBHpIHYAW7t2rQwfPlwAkaUrrrhCsLnwVeHnwi1g+Y+mGDNmjGC4X3/99fLggw/KzJkzBYcq/bCF8v3S8zzbJK0Uzfn4448Lbomrr77afF2YMmWKcVvwksG4uDDSGiRCjWMHMDQU/qtXX31VLLE18tcUvBW+8MILFdwIyAIXw4oVKwRHJ98qMe4BGQ7UhQsXyrnnnku1QMjzPPPBHe1Ih0OHDjUOWZyuOHpxwvrdHNRxmWIDMPxVgIutpjJt375dSkpKhM82npdcEzVv3tx8BN+zZ49xupLyUZxvmH4Bv/LKK4JDFX+avxzNx/jMw19+4403mv5IbbnnecapWlpaap4x39LSUsEXF7e3y9gAzApP02hxQAEWLXnEbjYKsNiJNFoLUoBFSx6xm40CLHYijdaCFGDRkkfsZhNXgMVOUK4uSAHmquQcmbcCzBFBuTpNBZirknNk3lkD2NjCfFHKHA+yhcesASxbC9ZxM8sBBVhm+Z1zox03wHKOQ7rgtDgQGYD1GlAgSsHxIC1UBNg4MgALcE3aVYQ4oACLkDDiOJVIAqxkWrGEQdUJMIyx6DMq41U3j0yURxJgmVi4jpEZDkQaYP8rWixBUKqsDGIs+ojmeKnOKth6kQZYsEvV3rLBAQVYNrieQ2MqwHJI2NlYqgIsG1zPoTEVYDkk7Gws1WmA2cMXCMobZsA2gtYR24IAcxDxwRg7LIHRN2MwFhT2+sJaB/06CzAA9fDDDwvRCVlIWISwL774Ytm8eXNiCMYkvCbPRCRRHkSGPumbMWx/n3/+uYkJy5ptmSupkwBDCISghPFhM5qAdQibCD1EiobIU8ZhD0GPX3m8L774Qk4++WQhdgXRrYMeL+z+nAPY+++/LxwNg4AvueSSUPmDxvjwww/NGIR2ItQTRN4UhnAhiArBUD766CNhLDsEW2aysJ32eVRT5wAGI8855xz56aefhDhb3IdFCBhBI3AEzzh+0BGtkLKwiFhh9peJsE6VI/qENW6Q/ToHMMIgJQufFCRTjtUXx9GwNbNtEUDuWHXTeQaQf/nll0QXRL9O3DiUcQ5g2eQtJ39wvAxzePTRRwMJDExfychqTzQ1GnvatGmCeZCsbpTLFGApSscPrgEDBphQmyk2Tasa2yKBiOnERS0WaYDB1CgQmsNqrieffFKIchjGvNgW8Xnh+wLQYYyR6T4VYDVwHJcIMVupFrbmYlu08WB5ewVwOHnt2UVhv1SwxqBJAVYDR/F14RKhGnYQ2sUSb3mUB0lExuYFghcJYvifd955xsmL742Ds4IcKxN9KcCOwWW/9jhGtUAfEUT422+/FQx72zHgevfddyv4xeyzqKdOAwyXBT4qfFVsL0EzGwMblwhjJKOwbLHK44a1vqD5law/pwGWbEFaFi0OKMCiJY+YzOboMhRgR3mhuRA4oAALgana5VEOKMCO8kJzIXBAARYCU7XLoxxQgB3lheZC4ECkARZUiM1U+Rb38VLlQ5D1Ig2wIBcak76cW0YkARZWILrqpBP38apbdybKIwmwTCxcx8gMBxRgmeFzzo4SGYARsE2pOLDAe1FBdGQAFhWG6DyC5YACLFh+am+VOKAA+48hmoTDgawBjFCTSsGECE2Fj+HAp+ZeswawmqemNeLAAQVYHKQY4TUowCIsnDhMTQEWBylGeA0KsAgLJw5TCx9gceCSrqHWHFCA1Zp12jAVDijAUuGS1qk1BxRgtWadNkyFAwqwVLikdWrNAQVYrVmnDVPhgAIsFS7lZp1AVh07gBFy6YknnhAOT7BxvEi5p/zXX38NhHHaSWociA3ADhw4IIT65siXZ555RjZu3FiBA9xTfv7558vIkSOF+hUq6E0oHIgFwAALceyJ/Ey+Jk6NGzdOiouLpaysrKaq+jxNDsQCYPPmzasQmLdVq1by9ttvy86dO4XAcWybEydOlEaNGiXYNXbsWFm7dm3iXjPhcMB5gO3evVuIyGy1UZs2bWT+/Ply0003Sf369Q3XGjduLAMHDhTCULZt21aGDx8uixYtkgsvvNA8txfAOGHCBKEOdpulyy67TDiAgee2rk0BL4dyAWpbHyD36NFDiExo52Xr23TPnj1mqybor213rHFsO9dS5wFGPFMiQVvGP/TQQ4LQ7L0/7d69u3z11VcyevRoA646deokHgPUvn37mvj3/hM2qICmGzp0qIwYMaKC7bZy5Urp1KmTFBUVybZt26hqiG2aQ6wAOXZhZZCtX79eunbtKmzVHK5lGpVf7DictrZly5byEvf/OQ8whHLw4EEjiYYNG0r79u1N/ngvM2bMMFqNdn369JHff/9d0DKjRo2iyBDb7po1a0yeMcePHy87duwQz/Nk8uTJpj6hx19//XXJyzvCWtovW7bMtOECkB944AFz1hL3yQjgFhYWmu092XOXyo5wwaUZV5rrX3/9lSg59dRTpWnTpon7VDOAYubMmaY6IcTRVGxz9erVE2Ljn3322eYZ4cy3bt1q8tu3b5elS5eaPFsc4capj1YEoGhDHu7fv18AL3mIbXPJkiVkhfnOnj1bGB8wEzLdAnPhwoXy9ddfm3ouX5wHGFGg0xUAEaoRPDYWGolQ4rbPw4cPJ33bBEy0ox7A42Astj0iT7PFvvbaa0YD0Sc2IvXYKjk1hDw0bNgw4WhAQEl/gwYNkv79+/NIAOaXX35p8i5fnAdY8+bNA+U/WxinbGDLYXTjV/PbV3awJk2aCIa8vSddvXq1FBQUGCcvhyhg/PMSwDNo3759YjUg9xxHiPazhPacPn06jwypBjNsyO6FgzrtDHbt2iV//PGHvT2u9Oeff5bevXtLs2bNTIqfDPuuuk48zxPOL+rXr1/SKmgujH8AOmfOnKR1cqHQeQ3GW1zdunWNrPbu3SvWvjEFKV6w47C10Fy2CcBAi82aNUuqO2kW98fUqVOFo47RVsnq8UaJpkoGfEAMEKsjtls7H1dT5wHGN0a/zYQfCxsomUBWrFghHMPMNsabHcKn3vLly82Z2OTZpjg3m+2ON0C2SQtgniejFi1aCN85+RyFewFQ0s7W3bx5s1Bev9wv59e4+OLsHGzduKXOAwwtMmTIkCNyKb/+8MMP0rNnT1mwYEHCZ4VdNWXKFOHoGZ6jGa699loBZOVNBJcDKYTz1X+qGfYXhj/P/AQIASP2U+vWrWXTpk3mMbYZ46CdeE7hiSeeKNQDqH67DcfvmDFjBNvs0KFDggZFC1KXtrx40N5lch5gMB87aPDgwWQNoUl69eplPg0hLOwqQIgrwFQov9x1113SpUuX8pwY4XueZ/I4YnEdIHDAiM+Kt0TzsPzCNlyeSOfOnYU3R/IY7mgwuw0C6JKSErHtunXrJi1btqSq+cLQrl07k+fy9NNPy+mnn24OusIGxI6knF8SDsEi7zLFAmC84uMKwNZJRRh45fnLCjQK9QEAgCSPWwIw4oJgO8XpiRuBZ9C6detIDCDYji1YePsDRBbQAIeKfLrCm08597xdTpo0SfxbJeV+ok9/G/8z1/KxABhMB2SPPPJIwuCu/LmIb4V8g8QT/9RTTxmtRTsI4eOJ5y8ycH5ShsOTTzZstbwFet4RDUfeairGWLx4seDRBxS0s8R4fJLipYN6tpy0Y8eO5kM782FLpAwCfJRhm1Vuw3MXKTYAs8y3BveGDRsSjk7e0vhmicCxl2xdf9qgQQPhuGRsLupjF82dO1fy8/ONv4vtjnK2UP/XAsDJQaGlpaVVxgMsfBHwj2PzlDMftnP6hXg5oYxntp7raewA5rpA4jZ/BVjcJBqx9aQIsIjNWqfjDAcUYM6Iys2JrwVTgQAAAHxJREFUKsDclJszs1aAOSMqNyeqAHNTbs7MWgHmjKjcnGggAOOvGZQ6SBR5kM6cgoB0IAALYiLaRzw5kBbA+O9iSqsk7jxIB/ppASydgbVtbnBAAZYbcs7aKhVgWWN9bgysAMsNOWdtlQqw2rJe26XEAQVYSmzSSrXlwP8BAAD//zNRO6kAAAAGSURBVAMAdCXLgzAGBLEAAAAASUVORK5CYII=",

});
