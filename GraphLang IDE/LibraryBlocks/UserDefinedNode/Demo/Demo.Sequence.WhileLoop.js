Demo.Sequence.WhileLoop = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.Sequence.WhileLoop',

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
        shape = this.canvas.paper.text(0,0,'While');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"While","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

/**
 *  Validation schematic for GraphLang.Shapes.Basic.Loop2.Sequence (flat sequence, frames run from left to right,
 *  wires crossing frame border use tunnels same as loops).
 *  Sequence inside WHILE LOOP, feedback node counts iterations, stop condition is computed in last frame.
 *      frame 0: cnt = feedback + 1, prints cnt, cnt -> feedback (through frame right tunnel)
 *      frame 1: prints 3
 *      frame 2: stop = !(cnt - 3) -> right tunnel -> while loop stop terminal
 *  Expected output: 1 3 2 3 3 3
 */
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "baef7946-356b-ad3a-2027-d7d3d65b5a1f",
    "x": 100,
    "y": 80,
    "width": 1150,
    "height": 330,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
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
        "id": "ad31abbe-f9f5-2671-f409-e432280a71e2",
        "x": 540.986328125,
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
    "type": "GraphLang.Shapes.Basic.Loop2.Sequence",
    "id": "e1eecfd8-cf98-07d9-bc68-67515dbbd9b5",
    "x": 260,
    "y": 120,
    "width": 806,
    "height": 240,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": false,
      "isSequence": true
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_Sequence",
    "composite": "baef7946-356b-ad3a-2027-d7d3d65b5a1f",
    "bgColor": "#D8C8A8",
    "color": "#8A6D3B",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "3ce1cb77-7cea-b257-c03a-10fd699f9717",
    "x": 140,
    "y": 260,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "baef7946-356b-ad3a-2027-d7d3d65b5a1f",
    "bgColor": "#0000FF",
    "color": "#0000FF",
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
    "type": "GraphLang.Shapes.Basic.FeedbackNode",
    "id": "72a1a538-867e-2f36-b38c-62526d6a31f9",
    "x": 140,
    "y": 150,
    "width": 36,
    "height": 26,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Shapes_Basic_FeedbackNode",
    "composite": "baef7946-356b-ad3a-2027-d7d3d65b5a1f",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.SequenceFrame",
    "id": "d7db4893-258f-f1f3-17c9-3f749b88a5f3",
    "x": 266,
    "y": 126,
    "width": 258,
    "height": 228,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "e1eecfd8-cf98-07d9-bc68-67515dbbd9b5"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "e1eecfd8-cf98-07d9-bc68-67515dbbd9b5",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "529a8af6-ba0a-5695-769d-169252df4c56",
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
            "id": "529a8af6-ba0a-5695-769d-169252df4c56-in0",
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
            "name": "529a8af6-ba0a-5695-769d-169252df4c56-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "529a8af6-ba0a-5695-769d-169252df4c56-out0",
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
            "name": "529a8af6-ba0a-5695-769d-169252df4c56-out0",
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
        "locatorY": 19.956140350877195
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "228d8e39-3574-667d-6726-82c52b9d75ac",
        "x": 243,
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
            "id": "228d8e39-3574-667d-6726-82c52b9d75ac-in0",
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
            "name": "228d8e39-3574-667d-6726-82c52b9d75ac-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "228d8e39-3574-667d-6726-82c52b9d75ac-out0",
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
            "name": "228d8e39-3574-667d-6726-82c52b9d75ac-out0",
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
        "locatorY": 27.412280701754387
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "4b533d61-0e35-9451-ebca-46b47ad8f841",
        "x": -15,
        "y": 26.499999999999996,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 180,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_RightTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "4b533d61-0e35-9451-ebca-46b47ad8f841-in0",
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
            "name": "4b533d61-0e35-9451-ebca-46b47ad8f841-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "4b533d61-0e35-9451-ebca-46b47ad8f841-out0",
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
            "name": "4b533d61-0e35-9451-ebca-46b47ad8f841-out0",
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
        "locatorY": 11.62280701754386
      }
    ]
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "3e044dff-6afc-cc66-d6ef-8db37a025a51",
    "x": 336,
    "y": 266,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "d7db4893-258f-f1f3-17c9-3f749b88a5f3",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Add",
    "id": "5103aecf-86bb-8de6-fa8d-4c9fe0661ebc",
    "x": 336,
    "y": 166,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Add",
    "composite": "d7db4893-258f-f1f3-17c9-3f749b88a5f3",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "d8fc2e5e-e1ec-900e-9d07-dab82a2804e9",
    "x": 286,
    "y": 296,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "d7db4893-258f-f1f3-17c9-3f749b88a5f3",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.SequenceFrame",
    "id": "59d0f507-70e1-9ad7-4af1-4a19934509d4",
    "x": 534,
    "y": 126,
    "width": 258,
    "height": 228,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "e1eecfd8-cf98-07d9-bc68-67515dbbd9b5"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "e1eecfd8-cf98-07d9-bc68-67515dbbd9b5",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "7fc486fa-6397-23d6-e141-a5f747150e82",
    "x": 634,
    "y": 256,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Console_output",
    "composite": "59d0f507-70e1-9ad7-4af1-4a19934509d4",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "7f5c3813-6b29-f33f-8b70-5bcad0212bc2",
    "x": 564,
    "y": 276,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "59d0f507-70e1-9ad7-4af1-4a19934509d4",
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
    "id": "6a479ff7-4f62-b722-a0d6-06cc60e818d4",
    "x": 802,
    "y": 126,
    "width": 258,
    "height": 228,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "isSequenceFrame": true,
      "owner": "e1eecfd8-cf98-07d9-bc68-67515dbbd9b5"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_SequenceFrame",
    "composite": "e1eecfd8-cf98-07d9-bc68-67515dbbd9b5",
    "bgColor": "#FFFFFF",
    "color": "#8A6D3B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "d0312bac-9c30-6780-476c-19dc823c6c22",
        "x": -15,
        "y": 35.5,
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
            "id": "d0312bac-9c30-6780-476c-19dc823c6c22-in0",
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
            "name": "d0312bac-9c30-6780-476c-19dc823c6c22-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "d0312bac-9c30-6780-476c-19dc823c6c22-out0",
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
            "name": "d0312bac-9c30-6780-476c-19dc823c6c22-out0",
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
        "locatorY": 15.570175438596493
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "38336b34-ba2c-8ef4-cd8b-2a2f0d712490",
        "x": 243,
        "y": 127.5,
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
            "id": "38336b34-ba2c-8ef4-cd8b-2a2f0d712490-in0",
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
            "name": "38336b34-ba2c-8ef4-cd8b-2a2f0d712490-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "38336b34-ba2c-8ef4-cd8b-2a2f0d712490-out0",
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
            "name": "38336b34-ba2c-8ef4-cd8b-2a2f0d712490-out0",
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
        "locatorY": 55.92105263157895
      }
    ]
  },
  {
    "type": "GraphLang.Math.Basic.Not",
    "id": "bb34659a-ed85-1312-e97b-55f4c02c0dba",
    "x": 922,
    "y": 246,
    "width": 80,
    "height": 30,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Not",
    "composite": "6a479ff7-4f62-b722-a0d6-06cc60e818d4",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "e4037cfa-76fe-e431-e1af-10f4fa8bb065",
    "x": 822,
    "y": 296,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "6a479ff7-4f62-b722-a0d6-06cc60e818d4",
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
    "type": "GraphLang.Math.Basic.Subtract",
    "id": "75751269-aa0e-e5e2-c1a2-dc618e8e4f46",
    "x": 842,
    "y": 156,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Subtract",
    "composite": "6a479ff7-4f62-b722-a0d6-06cc60e818d4",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HoverConnection",
    "id": "4288ada3-13bb-6df0-7a9d-916336f814e1",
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
        "x": 416,
        "y": 196
      },
      {
        "x": 436,
        "y": 196
      },
      {
        "x": 436,
        "y": 244.5
      },
      {
        "x": 315.5,
        "y": 244.5
      },
      {
        "x": 315.5,
        "y": 293
      },
      {
        "x": 335.5,
        "y": 293
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5103aecf-86bb-8de6-fa8d-4c9fe0661ebc",
      "port": "out1"
    },
    "target": {
      "node": "3e044dff-6afc-cc66-d6ef-8db37a025a51",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "396ad65a-763d-f3db-b371-f9daa385a678",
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
        "x": 839.85,
        "y": 308
      },
      {
        "x": 840.925,
        "y": 308
      },
      {
        "x": 840.925,
        "y": 202.0000002
      },
      {
        "x": 842,
        "y": 202.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e4037cfa-76fe-e431-e1af-10f4fa8bb065",
      "port": "out1"
    },
    "target": {
      "node": "75751269-aa0e-e5e2-c1a2-dc618e8e4f46",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "192648e0-519f-9e3e-8bf2-697607c5b4bc",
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
        "x": 581.85,
        "y": 288
      },
      {
        "x": 607.675,
        "y": 288
      },
      {
        "x": 607.675,
        "y": 283
      },
      {
        "x": 633.5,
        "y": 283
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7f5c3813-6b29-f33f-8b70-5bcad0212bc2",
      "port": "out1"
    },
    "target": {
      "node": "7fc486fa-6397-23d6-e141-a5f747150e82",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5dbce9f7-0c65-9f12-cc5d-d959b37f437b",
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
        "x": 303.521875,
        "y": 308
      },
      {
        "x": 319.7609375,
        "y": 308
      },
      {
        "x": 319.7609375,
        "y": 212.0000002
      },
      {
        "x": 336,
        "y": 212.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d8fc2e5e-e1ec-900e-9d07-dab82a2804e9",
      "port": "out1"
    },
    "target": {
      "node": "5103aecf-86bb-8de6-fa8d-4c9fe0661ebc",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "363e36fd-bd7b-94f1-195c-931f1f58f8de",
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
        "x": 157.85,
        "y": 272
      },
      {
        "x": 158,
        "y": 272
      },
      {
        "x": 158,
        "y": 176
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3ce1cb77-7cea-b257-c03a-10fd699f9717",
      "port": "out1"
    },
    "target": {
      "node": "72a1a538-867e-2f36-b38c-62526d6a31f9",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "510da8fd-204c-2516-88e2-50f25c849122",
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
        "x": 922,
        "y": 186
      },
      {
        "x": 942,
        "y": 186
      },
      {
        "x": 942,
        "y": 223.5
      },
      {
        "x": 922,
        "y": 223.5
      },
      {
        "x": 922,
        "y": 261
      },
      {
        "x": 922,
        "y": 261
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "75751269-aa0e-e5e2-c1a2-dc618e8e4f46",
      "port": "out1"
    },
    "target": {
      "node": "bb34659a-ed85-1312-e97b-55f4c02c0dba",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "762cc620-3cbe-38ee-a5a7-5099197b9926",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "d0312bac-9c30-6780-476c-19dc823c6c22",
      "sourcePortName": "d0312bac-9c30-6780-476c-19dc823c6c22-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 817,
        "y": 169
      },
      {
        "x": 829.5,
        "y": 169
      },
      {
        "x": 829.5,
        "y": 169.9999998
      },
      {
        "x": 842,
        "y": 169.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6a479ff7-4f62-b722-a0d6-06cc60e818d4",
      "port": "d0312bac-9c30-6780-476c-19dc823c6c22-out0"
    },
    "target": {
      "node": "75751269-aa0e-e5e2-c1a2-dc618e8e4f46",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5e32c420-8020-1eb3-b32e-90e29ac55f53",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "38336b34-ba2c-8ef4-cd8b-2a2f0d712490",
      "targetPortName": "38336b34-ba2c-8ef4-cd8b-2a2f0d712490-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 1002,
        "y": 261
      },
      {
        "x": 1045,
        "y": 261
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "bb34659a-ed85-1312-e97b-55f4c02c0dba",
      "port": "out1"
    },
    "target": {
      "node": "6a479ff7-4f62-b722-a0d6-06cc60e818d4",
      "port": "38336b34-ba2c-8ef4-cd8b-2a2f0d712490-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6241567d-c0f6-cbc4-cce8-03cac60d7e40",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "38336b34-ba2c-8ef4-cd8b-2a2f0d712490",
      "sourcePortName": "38336b34-ba2c-8ef4-cd8b-2a2f0d712490-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 1075,
        "y": 261
      },
      {
        "x": 1156.75,
        "y": 261
      },
      {
        "x": 1156.75,
        "y": 377
      },
      {
        "x": 1238.5,
        "y": 377
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6a479ff7-4f62-b722-a0d6-06cc60e818d4",
      "port": "38336b34-ba2c-8ef4-cd8b-2a2f0d712490-out0"
    },
    "target": {
      "node": "baef7946-356b-ad3a-2027-d7d3d65b5a1f",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "076b46c7-c223-fd49-9ad0-ef6dc5637062",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "529a8af6-ba0a-5695-769d-169252df4c56",
      "sourcePortName": "529a8af6-ba0a-5695-769d-169252df4c56-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 281,
        "y": 179
      },
      {
        "x": 308.5,
        "y": 179
      },
      {
        "x": 308.5,
        "y": 179.9999998
      },
      {
        "x": 336,
        "y": 179.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d7db4893-258f-f1f3-17c9-3f749b88a5f3",
      "port": "529a8af6-ba0a-5695-769d-169252df4c56-out0"
    },
    "target": {
      "node": "5103aecf-86bb-8de6-fa8d-4c9fe0661ebc",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a76c5161-a9a4-9501-0ca9-535faa6ef8d4",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "529a8af6-ba0a-5695-769d-169252df4c56",
      "targetPortName": "529a8af6-ba0a-5695-769d-169252df4c56-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 140,
        "y": 160.99999992
      },
      {
        "x": 120,
        "y": 160.99999992
      },
      {
        "x": 120,
        "y": 179
      },
      {
        "x": 251,
        "y": 179
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "72a1a538-867e-2f36-b38c-62526d6a31f9",
      "port": "out1"
    },
    "target": {
      "node": "d7db4893-258f-f1f3-17c9-3f749b88a5f3",
      "port": "529a8af6-ba0a-5695-769d-169252df4c56-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "bf9a23b1-3ad5-0962-c5e3-572c65df6aca",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "228d8e39-3574-667d-6726-82c52b9d75ac",
      "sourcePortName": "228d8e39-3574-667d-6726-82c52b9d75ac-out0",
      "targetTunnel": "d0312bac-9c30-6780-476c-19dc823c6c22",
      "targetPortName": "d0312bac-9c30-6780-476c-19dc823c6c22-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 539,
        "y": 196
      },
      {
        "x": 663,
        "y": 196
      },
      {
        "x": 663,
        "y": 169
      },
      {
        "x": 787,
        "y": 169
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d7db4893-258f-f1f3-17c9-3f749b88a5f3",
      "port": "228d8e39-3574-667d-6726-82c52b9d75ac-out0"
    },
    "target": {
      "node": "6a479ff7-4f62-b722-a0d6-06cc60e818d4",
      "port": "d0312bac-9c30-6780-476c-19dc823c6c22-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "400e0ab9-b266-3c73-5a8a-73c50dd421a1",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "228d8e39-3574-667d-6726-82c52b9d75ac",
      "targetPortName": "228d8e39-3574-667d-6726-82c52b9d75ac-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 416,
        "y": 196
      },
      {
        "x": 509,
        "y": 196
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5103aecf-86bb-8de6-fa8d-4c9fe0661ebc",
      "port": "out1"
    },
    "target": {
      "node": "d7db4893-258f-f1f3-17c9-3f749b88a5f3",
      "port": "228d8e39-3574-667d-6726-82c52b9d75ac-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c3adc85a-ee73-85dc-52c1-51ec5e7c1504",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "4b533d61-0e35-9451-ebca-46b47ad8f841",
      "targetPortName": "4b533d61-0e35-9451-ebca-46b47ad8f841-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 416,
        "y": 196
      },
      {
        "x": 436,
        "y": 196
      },
      {
        "x": 436,
        "y": 160
      },
      {
        "x": 281,
        "y": 160
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5103aecf-86bb-8de6-fa8d-4c9fe0661ebc",
      "port": "out1"
    },
    "target": {
      "node": "d7db4893-258f-f1f3-17c9-3f749b88a5f3",
      "port": "4b533d61-0e35-9451-ebca-46b47ad8f841-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "af849bb2-c297-2053-ccd5-26a143bd8557",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "4b533d61-0e35-9451-ebca-46b47ad8f841",
      "sourcePortName": "4b533d61-0e35-9451-ebca-46b47ad8f841-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 251,
        "y": 160
      },
      {
        "x": 213.5,
        "y": 160
      },
      {
        "x": 213.5,
        "y": 160.99999992
      },
      {
        "x": 176,
        "y": 160.99999992
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d7db4893-258f-f1f3-17c9-3f749b88a5f3",
      "port": "4b533d61-0e35-9451-ebca-46b47ad8f841-out0"
    },
    "target": {
      "node": "72a1a538-867e-2f36-b38c-62526d6a31f9",
      "port": "in1"
    }
  }
],

setPersistentAttributes: function(memento){
    var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
    this._super(memento);
    this.setDimension(symbolWidth, symbolHeight);
},

symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAP+UlEQVR4AeydCYwURRfHXy9gVBQQFVRQUVAUFARRrlWDeJsQb42AQSMxaFgP+GKiJoZESMznxaISRYwXMQgo4C0iHqCEG0EBFUUR8AC5RAnXur+C6u2dmV2Gne6Zrp5neN3V1dV1/N9/XlW/Xl+VVOh/ikCECJSI/qcIRIiAEixCcLVqESWYsiBSBJRgkcKrlSvBlAORIqAEixTeCCt3pOqcCNapUydRST4GuXA5J4Ll0rA+WxwIhEKwhQsXikryMAjjJxAKwcLoiNaRTASUYMnUa2xGpQSLjSqS2RElWJpeNSNMBJRgYaKpdaUhoARLg0QzwkRACRYmmlpXGgJKsDRINCNMBBJDMBy9Rx55pBxyyCFp0qhRI+ndu7e8//77snv37jDx07r2g0BiCGbHCcn69+8vt912my89evSQ2bNnyzXXXCP33nuv7Ny50xbXc8QI5JNgEQ9lb/Xt2rWTJ554Qp555hlfPvjgA/nxxx+lZ8+eMmbMGHn22Wf3FtZj5AgkjmA1Ida8eXN57rnn5JhjjpHy8nJZtWpVTUU1P0QEioZgYHbyySfLVVddJWvXrpWlS5eS5cuaNWvkzjvvFNZrrOOOPfZYeeihh2Tbtm1+GRK33367XHLJJebj/tVXXy0NGzY0a76LLrpIvv/+e9m4caMMHjzYr6e0tFSWLFnCo75UVFSY9WC3bt3Ms7TXsWNHmTRpUuLWiEVFMM/zpGvXrkbRc+fONWcOCxYsMPmvvfaaDBw4UF555RW54oor5PHHH5frr79eNm/eTDFfIBLkYi03duxYufXWW2XWrFly3XXXyeWXX26I9vzzz8ugQYMMEQcMGCB//vmneR5yPfnkk2Y9yPNPPfWUjB492hCtX79+8uCDDyZqjVhUBEPDhx9+OCfBYpH4999/Zfjw4cJ5+vTpPqkgzquvviqffvqpjBo1iqK+/Pbbb4YgU6ZMkZtuuslMuVjG7777Tlq3bi1vv/22yWctOHToUFm2bJlvxebMmSPDhg2TXr16ySeffCJ33HGHQMAZM2YY60pbn3/+ud+W64miIxhrMKYkq7jly5cbEl177bXSpUsXm23OTHv8xS7ujU2bNpk8DvXr1zfWql69elwK1/bZG264QRo0aGDyOXTu3FmwWhCY6zfeeEP27Nljpt/GjRuTZYQ+MbWWlJTIxIkTTV4SDkVHMKyPVTYKZD32zz//yI4dO2Ty5Mny1ltv+TJt2jSzJsLasbaiPHLQQQeZKY10UCBJy5Ytg1mGfDaD9RzWrFmzZnLiiSfabP/MGpG138qVK+Xvv//28wueyKEDJTk86+SjW7duNf0+9dRTzRkLRmL8+PFy8803V5NbbrlFFi9eLDwTtGD42iACzwXF8zzBAkkN/2HJdu3aJVg+pIZiicouKoKhYNY9aBB/Gec2bdpwMussLFsm2bBhg/mfW0zBHA6e5xmLxtcEJIeqnHm0qAjG9PTee+9J27Zt5dxzzzVKOvroo43SWXxDQJO574DVOv/8881nJki2L7vOJ1wap59+uqxbt05WrFiRVg/OYO7xonDYYYel3Xcxo2gIxjqqrKxMIMpdd90lrINQWIcOHaR79+7GB8XnJPIQyPb6668L7gzKNG3alOycxb4EPPbYY9XcH1hO3iCxbLhAcm4oJhUkjmDffvut3HfffQKJrJx33nnCmgtfFX4u3AIWfyzFiBEjhIX7pZdeKkOGDJEJEyYIDlXqYQrl+6XnefaRnM5YzocfflhwS1x44YXm68JLL71k3Ba8ZNAuLoycGonRw4kjGBYK/9WLL74oVpga+WsK3gpHjhxZzY2ALnAxzJs3T3B08q2SxT0kw4H68ccfywknnECxUMTzPPPBHetIhffcc49xyOJ0xdGLEzbo5qCMy5IYguGvglxMNamyfv16mTp1qvDZxvMyW6IWLVqYj+BbtmwxTlfOfBTnG2ZQwS+88ILgUMWfFszH8tE+/QjmX3nllaY+zjbf8zzjVJ0/f765R3/nz58v+OKS9naZGIJZ5ek5XggoweKlj8T1RgmWOJXGa0BKsHjpI3G9UYIlTqXxGpASLF76SFxvkkqwxCnK1QEpwVzVnCP9VoI5oihXu6kEc1VzjvS7YAT7f1mpqOQPg0LxsWAEK9SAtd38IqAEyy/eRdfaAROs6BDSAeeEQGwI1qfvYFEJD4OcWBHiw7EhWIhj0qpihIASLEbKSGJXYkmwqeNGSRRSkwKjaIs649JeTf3IR34sCZaPgWsb+UEg1gT7X/lMCUOyhTKMtqgjnu1l26twy8WaYOEOVWsrBAJKsEKgXkRtKsGKSNmFGKoSrBCoF1GbSrAiUnYhhuo0wezmCwTljTJgG0HriG1BgDmE+GC0HZXCqJs2aAuJenxRjYN6nSUYhLr//vuF6IQMJCpB2e3bt5fVq1f7TdAm4TW5JyJ+fhgJ6qRu2rD1ffHFFyYmLGO2ea6cnSQYSiAEJcBHDTQB61A2EXqIFI2QJo/NHsJuP7W9L7/8Ug499FAhdgXRrcNuL+r6nCPYu+++K2wNg4LPPPPMSPHBYnz44YemDUI7EeoJIW0yIzgQRIVgKB999JHQlm2CKTNT2E57P65n5wgGkMcff7z89NNPQpwtrqMSFIyiUTiKp50g6YhWSF5UQqww+2MirFNqRJ+o2g2zXucIRhikTOGTwgSltrrYjoapmWmLAHK1lc3lHkT+5Zdf/CqIfu1fOJRwjmCFxJadP9hehj488MADoQQGpq5MYq0nlhqLPW7cOGF5kKlsnPOUYFlqJ0iuvn37mlCbWT6aUzGmRQIRU4mLVizWBAPUOAiWw1quRx55RIhyGEW/mBbxeeH7gtBRtJHvOpVg+0EclwgxWykWteViWrTxYHl7hXA4ee3eRVG/VDDGsEUJth9E8XXhEqEY6yCsixXe8sgPU4iMzQsELxLE8D/ppJOMkxffGxtnhdlWPupSgtWCctB61FIs1FsEEf7mm2+Ehb2tGHK9+eab1fxi9l7cz04TDJcFPip8VUwvYYPNAhuXCG1kkqjWYqntRjW+sPHKVJ/TBMs0IM2LFwJKsHjpIyG9qRqGEqwKC01FgIASLAJQtcoqBJRgVVhoKgIElGARgKpVViGgBKvCQlMRIBBrgoUVYjNb3JLeXrY4hFku1gQLc6AJqcu5YcSSYFEFoqtJO0lvr6Zx5yM/lgTLx8C1jfwgoATLD85F20psCEbANpVRoQXeiwujY0OwuACi/QgXASVYuHhqbSkIKMH2AaKnaBAoGMEINakSTojQbHCMhj77r7VgBNt/17REEhBQgiVBizEegxIsxspJQteUYEnQYozHoASLsXKS0LXoCZYElHQMdUZACVZn6PTBbBBQgmWDkpapMwJKsDpDpw9mg4ASLBuUtEydEVCC1Rk6fTAbBJRg2aBUnGVCGbVTBNu0aZP07NlTbHyuQYMGpYFA0DYbJdCWe+edd9LKrVmzRlq3bu3XZSPlEFnQPkc91Jf2cIYMQj0FdwMhKqItRtrWSRnK2ntJPztFsCZNmkiHDh18nXz99dcC6fyMysSvv/4qS5curUxV/ZsxY0bVxb7UihUrZN26deYK5ROXy1zoIVQEnCIYI7/gggs4GSECc6o1WLRokWzcuNHct4fZs2enERESVlRUmCKtWrWSVpViLvQQKgLOEaxt27ZmaxVQgEg///wzSSMQhq1YzEXgsHz5crNxg82i3IIFC+ylUGfjxo3967okUoPGERyvLvUk7RnnCEaQXPYpsopYvHixTcpff/0l8+bNM9f169cXYpxyQYxV9vohjWzevFmC+/50795dKM+9VNm9e7dMmjRJOnbsaNZrjRo1EoICs4YLlsWSsr5iukVYdwXv15aG8DNnzhQ2dmjYsKFp56ijjpL+/fvLsmXLans09vecI1jTpk2rrcOIAr1r1y4DNOsqS5xTTjlFhg4davI5TJ8+XWw5dtCw5SBWly5dKJIm27dvF8KW9+vXTwilSYGdO3fKhAkT5LLLLhPqIS8Xob7hw4fLxRdfLF999ZXs2bPHVLdt2zaZOHGi0LfRo0cLJDQ3HDs4RzDP86S0tNSHGQuG5SIDBVkSoRimqebNm3NLmBL/+OMPk2bttnXrVpM+7rjjalx/zZ07V55++mlTLvXwww8/yNixY1Ozs7oOFpoyZYqMGDEimFUtDeH4oWSa+qsVjOmFcwQDx3bt2vlTGlPT6tWrBWvDNMN9hOmmRYsW/nYvlGEtxj3Ixhnp3LmzNGvWjGRGYWqcM2eOMM1yJqy4LQgBsTT2+kDPTNXl5eW+dbrxxhuFqZeAw0yNuGSoE5K9/PLLvgUmzxVxkmBt2rTxw3yjDKY7XA5MlwB/xBFHyFlnnSUHH3ywb+2YYj777DNDRNwblEOwdEyTpFOF/EcffVTYNtDzPHMeMGCAXwxrSb1+xgEmsIK8zfIYlpSpkiUA160q32ppm/Uc16wtraXm2hVxkmAoActiQcaSEFv+999/N1lnnHGGtGzZ0qSDC3im0FWrVoklmOd5voUzhVMO7M/IG2Ywu169esHLnNJYX34gVLJ27VrhhwOhrLAUsPcZG9aNsi6JkwTDsmB5LNCLKn1fkydPtpcCqWzcfKZT65zFWrCDhl2LZSKQX0llgs0QeKurTOq/OiLgJMEYK553z/NIGtcEe/tw4XmeBJ2xTZo0kW7dunHLOGDHjBnjr2UgHjvJmpsZDlgrz9vbRobboWaxDxFfIbBYmWTDhg21WttQOxNiZc4SjKkLCwQWO3bskPXr15M0a7PTTjvNpO2hV69eNilLlizx0xCMdZqfkecEa0WsMc2uXLlS7EsI10kRZwmG5YEg1RRReZHprbB9+/Zi3RWVRfx/PXr08NOFSPAjwV9H2/xIBg4caNaHvDiwoOeFwq7H+vTpI1g2yrokzhIMy5OJYL179/ZdGFYRrKVYl9lrzhAOzzvpQgk/kuBfhOCf69q1q/kUhotl/PjxpmslJSVy9913Gw+/yXDo4CzBwDjVArEN3tlnn82tasI0BPGCmSz+a/N/BctGmcZKYblqawNHLH692srE9Z7TBMMCYYksuKy9go5Qm88Z4kFA0sg555wjcXhDbNCggYwcOVKmTZsm/GC4pn9YLawu+WVlZeJ5+XnZoO0wxWmCQSb8WqxNkFmzZglvjZkA4q2TNzHKIcOGDctUTIYMGWLWOpTJtI1eTfdr+2sKPllRH8I3TcoGG/e8vZ+/+F66ZcsW0z5fCPg8hC/M89wkF2N0mmAMQCXeCCjB4q0f53uXJcGcH6cOoEAIKMEKBHyxNKsEKxZNF2icSrACAV8szSrBikXTBRqnEqxAwBdLs6EQDCemSifz5zRxwyGX/oTxIwiFYGF0ROtIJgI5EYy/gVdZKEnHIBfq50SwXBrWZ4sDASVYcei5YKNUghUM+uJoWAlWHHou2CiVYHWFXp/LCgElWFYwaaG6IvAfAAAA//8g/1sFAAAABklEQVQDAA8gO4OeTwB6AAAAAElFTkSuQmCC",

});
