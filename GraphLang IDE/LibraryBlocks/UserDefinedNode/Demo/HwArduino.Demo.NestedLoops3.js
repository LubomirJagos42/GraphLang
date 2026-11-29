HwArduino.Demo.NestedLoops3 = GraphLang.UserDefinedNode.extend({
NAME: "HwArduino.Demo.NestedLoops3",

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
        shape = this.canvas.paper.path('M8,15L52,15L52,43L8,43Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"none","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M14,20L46,20L46,38L14,38Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"none","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M20,25L40,25L40,33L20,33Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"none","opacity":1});
        shape.data("name","Rectangle");

        // Label
        shape = this.canvas.paper.text(0,0,'3');
        shape.attr({"x":30,"y":29.5,"text-anchor":"middle","text":"3","font-size":8,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'Demo');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Demo","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'loops');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"loops","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.ForLoop",
    "id": "c80da269-52b9-5b2c-3b98-75af25afd288",
    "x": 478,
    "y": 129,
    "width": 432,
    "height": 328,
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
        "id": "fae33300-5d3d-b819-9e31-41521be7c7b9",
        "x": 188.4892578125,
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
        "id": "6bb74a15-d503-0f64-5e64-1b79037ff747",
        "x": -15,
        "y": 254.5,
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
            "id": "6bb74a15-d503-0f64-5e64-1b79037ff747-in0",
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
            "name": "6bb74a15-d503-0f64-5e64-1b79037ff747-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "6bb74a15-d503-0f64-5e64-1b79037ff747-out0",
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
            "name": "6bb74a15-d503-0f64-5e64-1b79037ff747-out0",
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
        "locatorY": 77.59146341463415
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "337890a8-fa6f-dd3b-f2ee-32d72838c407",
        "x": -15,
        "y": 214.49999999999997,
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
            "id": "337890a8-fa6f-dd3b-f2ee-32d72838c407-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "FILE*",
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
            "name": "337890a8-fa6f-dd3b-f2ee-32d72838c407-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "337890a8-fa6f-dd3b-f2ee-32d72838c407-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "FILE*",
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
            "name": "337890a8-fa6f-dd3b-f2ee-32d72838c407-out0",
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
        "locatorY": 65.39634146341463
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "96f9e8e7-e893-7fe5-6cc5-f5b21ef40a70",
        "x": 417,
        "y": 261.49999999999994,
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
            "id": "96f9e8e7-e893-7fe5-6cc5-f5b21ef40a70-in0",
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
            "name": "96f9e8e7-e893-7fe5-6cc5-f5b21ef40a70-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "96f9e8e7-e893-7fe5-6cc5-f5b21ef40a70-out0",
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
            "name": "96f9e8e7-e893-7fe5-6cc5-f5b21ef40a70-out0",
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
        "locatorY": 79.72560975609755
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.Multilayered3_enhanced",
    "id": "9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2",
    "x": 549,
    "y": 219,
    "width": 125,
    "height": 91,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": true,
      "isLoop": false,
      "isMultilayered": true,
      "activeLayer": 2
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_Multilayered3_enhanced",
    "composite": "c80da269-52b9-5b2c-3b98-75af25afd288",
    "ports": [
      {
        "type": "GraphLang.InputPort",
        "id": "4778306b-2331-43d1-0ab7-6fbf188662cc",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "allowMultipleConnections": false,
          "connectionMandatory": false,
          "value": 0,
          "status": 0,
          "executionOrder": -1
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
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "db969af2-3cac-2253-91b0-738815adc2ce",
        "x": 110,
        "y": 36.5,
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
            "id": "db969af2-3cac-2253-91b0-738815adc2ce-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "string",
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
            "name": "db969af2-3cac-2253-91b0-738815adc2ce-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "db969af2-3cac-2253-91b0-738815adc2ce-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "string",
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
            "name": "db969af2-3cac-2253-91b0-738815adc2ce-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FF3385",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.RightRelPortLocator",
        "locatorX": 15,
        "locatorY": 40.10989010989011
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2_jailhouseLayer0",
    "x": 551,
    "y": 221,
    "width": 121,
    "height": 87,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2",
      "layerText": "0",
      "enableAutoresize": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2",
    "ports": [],
    "bgColor": "#D64ED6",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "fa8ec93d-b623-001c-a9c0-1f445b3ea9bf",
    "x": 599,
    "y": 251,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "string",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "multilayered_9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2_jailhouseLayer0",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "zero",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2_jailhouseLayer1",
    "x": 551,
    "y": 221,
    "width": 121,
    "height": 87,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2",
      "layerText": "1",
      "enableAutoresize": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2",
    "ports": [],
    "bgColor": "#D212B5",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "79798cca-7c8a-b8a0-dbe7-d80dced828f8",
    "x": 590,
    "y": 251,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "string",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "multilayered_9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2_jailhouseLayer1",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "one",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwRaspiZero.File.fwrite",
    "id": "b4086f8c-0434-8d2c-a7b8-24344849c5fe",
    "x": 760,
    "y": 340,
    "width": 81,
    "height": 60.928,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwRaspiZero_File_fwrite",
    "composite": "c80da269-52b9-5b2c-3b98-75af25afd288",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.File.fopen",
    "id": "c0c3f703-a6df-060a-ff32-3908caef4597",
    "x": 233,
    "y": 64,
    "width": 86,
    "height": 60.928,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwRaspiZero_File_fopen",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.File.fclose",
    "id": "27fdd4b6-1b99-25de-59ab-42973f422e6a",
    "x": 1056,
    "y": 346,
    "width": 86,
    "height": 60.928,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwRaspiZero_File_fclose",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2_jailhouseLayer2",
    "x": 551,
    "y": 221,
    "width": 121,
    "height": 87,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2",
      "layerText": "2",
      "enableAutoresize": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2",
    "ports": [],
    "bgColor": "#820FB8",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "314787f0-cfa3-fa43-7a3e-ad3360a0b2f1",
    "x": 584,
    "y": 251,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "string",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "multilayered_9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2_jailhouseLayer2",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "two",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "a853b053-1468-f0bb-cb42-3ca2d4eccaf3",
    "x": 424,
    "y": 149,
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
    "type": "HoverConnection",
    "id": "5effd713-ae8c-627b-742a-32baad7dd5b3",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "db969af2-3cac-2253-91b0-738815adc2ce",
      "targetPortName": "db969af2-3cac-2253-91b0-738815adc2ce-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 615.5,
        "y": 263
      },
      {
        "x": 659,
        "y": 263
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "314787f0-cfa3-fa43-7a3e-ad3360a0b2f1",
      "port": "out1"
    },
    "target": {
      "node": "9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2",
      "port": "db969af2-3cac-2253-91b0-738815adc2ce-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "79e9ba0c-f3b9-0205-58f4-6bc1c5c8ac14",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "db969af2-3cac-2253-91b0-738815adc2ce",
      "targetPortName": "db969af2-3cac-2253-91b0-738815adc2ce-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 621.8650390625,
        "y": 263
      },
      {
        "x": 659,
        "y": 263
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "79798cca-7c8a-b8a0-dbe7-d80dced828f8",
      "port": "out1"
    },
    "target": {
      "node": "9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2",
      "port": "db969af2-3cac-2253-91b0-738815adc2ce-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8d6567aa-7892-743b-1e72-4cf5b5f83cc6",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "db969af2-3cac-2253-91b0-738815adc2ce",
      "targetPortName": "db969af2-3cac-2253-91b0-738815adc2ce-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 635.40341796875,
        "y": 263
      },
      {
        "x": 659,
        "y": 263
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "fa8ec93d-b623-001c-a9c0-1f445b3ea9bf",
      "port": "out1"
    },
    "target": {
      "node": "9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2",
      "port": "db969af2-3cac-2253-91b0-738815adc2ce-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0c90f2d0-3916-7c14-6419-e790ff4b9caa",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "db969af2-3cac-2253-91b0-738815adc2ce",
      "sourcePortName": "db969af2-3cac-2253-91b0-738815adc2ce-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 689,
        "y": 263
      },
      {
        "x": 725.8810960640001,
        "y": 263
      },
      {
        "x": 725.8810960640001,
        "y": 376.46399999999994
      },
      {
        "x": 762.762192128,
        "y": 376.46399999999994
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2",
      "port": "db969af2-3cac-2253-91b0-738815adc2ce-out0"
    },
    "target": {
      "node": "b4086f8c-0434-8d2c-a7b8-24344849c5fe",
      "port": "stringToWrite"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9b7e5ffe-638c-34d5-83f9-5ed6b2ff2b18",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceMultilayered": "c80da269-52b9-5b2c-3b98-75af25afd288",
      "sourcePortName": "iterationTerminalOutput"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 486.64,
        "y": 161.8
      },
      {
        "x": 517.47,
        "y": 161.8
      },
      {
        "x": 517.47,
        "y": 236
      },
      {
        "x": 548.3,
        "y": 236
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "c80da269-52b9-5b2c-3b98-75af25afd288",
      "port": "iterationTerminalOutput"
    },
    "target": {
      "node": "9aa3ffd0-7126-12a2-1b81-521e4bbfd7f2",
      "port": "layerSelector"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1772ca39-c8ce-d61c-be29-5cfcc11c0aa7",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "6bb74a15-d503-0f64-5e64-1b79037ff747",
      "sourcePortName": "6bb74a15-d503-0f64-5e64-1b79037ff747-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 493,
        "y": 391
      },
      {
        "x": 627.8810960640001,
        "y": 391
      },
      {
        "x": 627.8810960640001,
        "y": 398.2366556160001
      },
      {
        "x": 762.762192128,
        "y": 398.2366556160001
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "c80da269-52b9-5b2c-3b98-75af25afd288",
      "port": "6bb74a15-d503-0f64-5e64-1b79037ff747-out0"
    },
    "target": {
      "node": "b4086f8c-0434-8d2c-a7b8-24344849c5fe",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "55b2fb52-7641-8af7-e121-ea565d030fcd",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "96f9e8e7-e893-7fe5-6cc5-f5b21ef40a70",
      "targetPortName": "96f9e8e7-e893-7fe5-6cc5-f5b21ef40a70-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 844.064580864,
        "y": 398.2366556160001
      },
      {
        "x": 895,
        "y": 397.99999999999994
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "b4086f8c-0434-8d2c-a7b8-24344849c5fe",
      "port": "errorOut"
    },
    "target": {
      "node": "c80da269-52b9-5b2c-3b98-75af25afd288",
      "port": "96f9e8e7-e893-7fe5-6cc5-f5b21ef40a70-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "55692344-e265-27f7-0e16-b2e2a0ce6a00",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "96f9e8e7-e893-7fe5-6cc5-f5b21ef40a70",
      "sourcePortName": "96f9e8e7-e893-7fe5-6cc5-f5b21ef40a70-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 925,
        "y": 397.99999999999994
      },
      {
        "x": 990.797209984,
        "y": 397.99999999999994
      },
      {
        "x": 990.797209984,
        "y": 400.2366556160001
      },
      {
        "x": 1056.594419968,
        "y": 400.2366556160001
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "c80da269-52b9-5b2c-3b98-75af25afd288",
      "port": "96f9e8e7-e893-7fe5-6cc5-f5b21ef40a70-out0"
    },
    "target": {
      "node": "27fdd4b6-1b99-25de-59ab-42973f422e6a",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "73a56254-c967-275b-a7c3-30099d8527d1",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "6bb74a15-d503-0f64-5e64-1b79037ff747",
      "targetPortName": "6bb74a15-d503-0f64-5e64-1b79037ff747-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 320.9332899840001,
        "y": 119.23665561600012
      },
      {
        "x": 356.96664499200006,
        "y": 119.23665561600012
      },
      {
        "x": 356.96664499200006,
        "y": 391
      },
      {
        "x": 463,
        "y": 391
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": true,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "c0c3f703-a6df-060a-ff32-3908caef4597",
      "port": "errorOut"
    },
    "target": {
      "node": "c80da269-52b9-5b2c-3b98-75af25afd288",
      "port": "6bb74a15-d503-0f64-5e64-1b79037ff747-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "4efb1045-5569-fe68-6576-bdcd1d6a6ea0",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "337890a8-fa6f-dd3b-f2ee-32d72838c407",
      "targetPortName": "337890a8-fa6f-dd3b-f2ee-32d72838c407-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 320.9332899840001,
        "y": 79.50820812800009
      },
      {
        "x": 391.96664499200006,
        "y": 79.50820812800009
      },
      {
        "x": 391.96664499200006,
        "y": 351
      },
      {
        "x": 463,
        "y": 351
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "c0c3f703-a6df-060a-ff32-3908caef4597",
      "port": "fileRef"
    },
    "target": {
      "node": "c80da269-52b9-5b2c-3b98-75af25afd288",
      "port": "337890a8-fa6f-dd3b-f2ee-32d72838c407-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "af4bdd93-319f-e456-c15a-e2049b9abe85",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 320.9332899840001,
        "y": 79.50820812800009
      },
      {
        "x": 961.7638549760001,
        "y": 79.50820812800009
      },
      {
        "x": 961.7638549760001,
        "y": 360.5082081280001
      },
      {
        "x": 1056.594419968,
        "y": 360.5082081280001
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": true,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "c0c3f703-a6df-060a-ff32-3908caef4597",
      "port": "fileRef"
    },
    "target": {
      "node": "27fdd4b6-1b99-25de-59ab-42973f422e6a",
      "port": "fileRef"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3ba5d9da-ae0e-c462-95a8-d65dcabb174e",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "337890a8-fa6f-dd3b-f2ee-32d72838c407",
      "sourcePortName": "337890a8-fa6f-dd3b-f2ee-32d72838c407-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 493,
        "y": 351
      },
      {
        "x": 627.8810960640001,
        "y": 351
      },
      {
        "x": 627.8810960640001,
        "y": 356.008208128
      },
      {
        "x": 762.762192128,
        "y": 356.008208128
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "c80da269-52b9-5b2c-3b98-75af25afd288",
      "port": "337890a8-fa6f-dd3b-f2ee-32d72838c407-out0"
    },
    "target": {
      "node": "b4086f8c-0434-8d2c-a7b8-24344849c5fe",
      "port": "fileRef"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ef4bbefa-c356-b0b5-2785-6df1dd752677",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 441.85,
        "y": 161
      },
      {
        "x": 458.413,
        "y": 161
      },
      {
        "x": 458.413,
        "y": 161.8
      },
      {
        "x": 474.976,
        "y": 161.8
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 3
    },
    "source": {
      "node": "a853b053-1468-f0bb-cb42-3ca2d4eccaf3",
      "port": "out1"
    },
    "target": {
      "node": "c80da269-52b9-5b2c-3b98-75af25afd288",
      "port": "iterationTerminal"
    }
  }
],
applyAlpha: function(){},
layerGet: function(name, attributes){
  if(this.svgNodes===null) return null;
  var result=null;
  this.svgNodes.some(function(shape){
     if(shape.data("name")===name){
        result=shape;
     }
     return result!==null;
  });
  return result;
},
layerAttr: function(name, attributes){
 if(this.svgNodes===null) return;
 this.svgNodes.forEach(function(shape){
         if(shape.data("name")===name){
              shape.attr(attributes);
         }
 });
},
layerShow: function(name, flag, duration){
  if(this.svgNodes===null) return;
  if(duration){
    this.svgNodes.forEach(function(node){
        if(node.data("name")===name){
            if(flag){
                node.attr({ opacity : 0 }).show().animate({ opacity : 1 }, duration);
            }
            else{
                node.animate({ opacity : 0 }, duration, function () { this.hide() });
            }
        }
    });
  }
  else{
      this.svgNodes.forEach(function(node){
          if(node.data("name")===name){
               if(flag){node.show();}
               else{node.hide();}
           }
       });
  }
},
getParameterSettings: function(){
    return [];
},
addPort: function(port, locator){
    this._super(port, locator);
    return port;
},
getPersistentAttributes : function(){
    var memento = this._super();
    memento.labels = [];
    this.children.each(function(i,e){
        var labelJSON = e.figure.getPersistentAttributes();
        labelJSON.locator=e.locator.NAME;
        memento.labels.push(labelJSON);
    });
    return memento;
},
setPersistentAttributes: function(memento){
    var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
    this._super(memento);
    this.setDimension(symbolWidth, symbolHeight);
    this.resetChildren();
    $.each(memento.labels, $.proxy(function(i,json){
        var figure =  eval("new "+json.type+"()");
        figure.attr(json);
        var locator =  eval("new "+json.locator+"()");
        this.add(figure, locator);
    },this));
},

symbolPicture: "data:image/png;base64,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",

});
