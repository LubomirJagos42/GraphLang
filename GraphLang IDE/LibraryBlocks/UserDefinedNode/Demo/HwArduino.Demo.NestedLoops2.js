HwArduino.Demo.NestedLoops2 = GraphLang.UserDefinedNode.extend({
NAME: "HwArduino.Demo.NestedLoops2",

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
        shape = this.canvas.paper.path('M10,16L50,16L50,42L10,42Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"none","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M19,22L41,22L41,36L19,36Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"none","opacity":1});
        shape.data("name","Rectangle");

        // Label
        shape = this.canvas.paper.text(0,0,'2');
        shape.attr({"x":30,"y":29,"text-anchor":"middle","text":"2","font-size":10,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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
    "type": "GraphLang.Shapes.Basic.Loop2.Multilayered3",
    "id": "31804323-ca14-1b39-165a-8fadde5059d8",
    "x": 1039,
    "y": 27,
    "width": 387,
    "height": 240,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": false,
      "isMultilayered": true,
      "activeLayer": 3
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_Multilayered3",
    "ports": [
      {
        "type": "GraphLang.InputPort",
        "id": "2cc0a2a3-d9cb-d9d2-0c56-a22a4e101fff",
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
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.Multilayered3_enhanced",
    "id": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
    "x": 371,
    "y": 54,
    "width": 601,
    "height": 430,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isLoop": false,
      "isMultilayered": true,
      "activeLayer": 0
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_Multilayered3_enhanced",
    "ports": [
      {
        "type": "GraphLang.InputPort",
        "id": "e99a354c-ee31-18c1-b903-a97a8175abcd",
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
        "maxFanOut": 9007199254740991,
        "name": "layerSelector",
        "locatorX": -0.7,
        "locatorY": 17,
        "locator": "draw2d.layout.locator.XYAbsPortLocator"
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
        "id": "82f20d25-220a-4bd2-6af2-f59cf1b70c55",
        "x": -15,
        "y": 217.5,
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
            "id": "82f20d25-220a-4bd2-6af2-f59cf1b70c55-in0",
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
            "name": "82f20d25-220a-4bd2-6af2-f59cf1b70c55-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "82f20d25-220a-4bd2-6af2-f59cf1b70c55-out0",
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
            "name": "82f20d25-220a-4bd2-6af2-f59cf1b70c55-out0",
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
        "locatorY": 50.58139534883721
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626",
        "x": 586,
        "y": 325.5,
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
            "id": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626-in0",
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
            "name": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626-out0",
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
            "name": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626-out0",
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
        "locatorY": 75.69767441860465
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "4c700a77-f94d-1d01-e048-54f75bb4a385",
    "x": 171,
    "y": 64,
    "width": 21.5615234375,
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
    "text": "33",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.begin",
    "id": "eb0c6af7-8898-1074-435b-dfdf1372758e",
    "x": 162,
    "y": 212,
    "width": 88.701171875,
    "height": 80.91549715073495,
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
    "type": "HwArduino.Serial.begin",
    "id": "8e561b47-38ab-6931-49e6-8e154bdfb17f",
    "x": 1101,
    "y": 321,
    "width": 88.701171875,
    "height": 80.91549715073495,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwArduino_Serial_begin",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_31804323-ca14-1b39-165a-8fadde5059d8_jailhouseLayer0",
    "x": 1041,
    "y": 29,
    "width": 383,
    "height": 236,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "31804323-ca14-1b39-165a-8fadde5059d8",
      "layerText": "---"
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "31804323-ca14-1b39-165a-8fadde5059d8",
    "ports": [],
    "bgColor": "#C6FFCE",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.Multilayered3_enhanced",
    "id": "2ceed082-d123-8941-9e36-fb8d4e570294",
    "x": 1124,
    "y": 76,
    "width": 206,
    "height": 101,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": false,
      "isMultilayered": true,
      "activeLayer": 0
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_Multilayered3_enhanced",
    "composite": "multilayered_31804323-ca14-1b39-165a-8fadde5059d8_jailhouseLayer0",
    "ports": [
      {
        "type": "GraphLang.InputPort",
        "id": "c8e96c26-19da-1c2b-da51-6cf6aaed0971",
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
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_2ceed082-d123-8941-9e36-fb8d4e570294_jailhouseLayer0",
    "x": 1129,
    "y": 81,
    "width": 196,
    "height": 91,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "2ceed082-d123-8941-9e36-fb8d4e570294",
      "layerText": "---",
      "enableAutoresize": false
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "2ceed082-d123-8941-9e36-fb8d4e570294",
    "ports": [],
    "bgColor": "#889BA2",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "bddb94b9-d6c6-7933-4623-a451cf03e4cb",
    "x": 1180,
    "y": 116,
    "width": 89,
    "height": 42,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_WhileLayer",
    "composite": "multilayered_2ceed082-d123-8941-9e36-fb8d4e570294_jailhouseLayer0",
    "bgColor": "#F0F0F0",
    "color": "#333333",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "d4db64d9-2096-c1d2-ca96-565b11b9fbc2",
        "x": 10.486328125,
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
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_31804323-ca14-1b39-165a-8fadde5059d8_jailhouseLayer1",
    "x": 1041,
    "y": 29,
    "width": 383,
    "height": 236,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "31804323-ca14-1b39-165a-8fadde5059d8",
      "layerText": "---"
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "31804323-ca14-1b39-165a-8fadde5059d8",
    "ports": [],
    "bgColor": "#A1A644",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_55ecd103-10e9-d2c9-290c-cd4a28af9488_jailhouseLayer0",
    "x": 373,
    "y": 56,
    "width": 597,
    "height": 426,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
      "layerText": "33",
      "enableAutoresize": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
    "ports": [],
    "bgColor": "#388AC0",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "1b84d453-8035-24a6-8925-b332528dcf19",
    "x": 502,
    "y": 100,
    "width": 68,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "multilayered_55ecd103-10e9-d2c9-290c-cd4a28af9488_jailhouseLayer0",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "88ed89fe-729f-1123-5824-3c5cf528c039",
    "x": 739,
    "y": 219,
    "width": 86,
    "height": 78.21264823944955,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "multilayered_55ecd103-10e9-d2c9-290c-cd4a28af9488_jailhouseLayer0",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_55ecd103-10e9-d2c9-290c-cd4a28af9488_jailhouseLayer1",
    "x": 373,
    "y": 56,
    "width": 597,
    "height": 426,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
      "layerText": "71",
      "enableAutoresize": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
    "ports": [],
    "bgColor": "#75FE49",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.Multilayered3_enhanced",
    "id": "60b9d819-82a0-d86d-865b-7ebaaa66341b",
    "x": 514,
    "y": 143,
    "width": 390,
    "height": 310,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isLoop": false,
      "isMultilayered": true,
      "activeLayer": 1
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_Multilayered3_enhanced",
    "composite": "multilayered_55ecd103-10e9-d2c9-290c-cd4a28af9488_jailhouseLayer1",
    "ports": [
      {
        "type": "GraphLang.InputPort",
        "id": "a484ddd9-7068-658c-a9f0-aaadaf7425ee",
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
        "maxFanOut": 9007199254740991,
        "name": "layerSelector",
        "locatorX": -0.7,
        "locatorY": 17,
        "locator": "draw2d.layout.locator.XYAbsPortLocator"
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
        "id": "3b012112-53b4-77b7-5264-cc0689386515",
        "x": -15,
        "y": 193.5,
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
            "id": "3b012112-53b4-77b7-5264-cc0689386515-in0",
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
            "name": "3b012112-53b4-77b7-5264-cc0689386515-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "3b012112-53b4-77b7-5264-cc0689386515-out0",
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
            "name": "3b012112-53b4-77b7-5264-cc0689386515-out0",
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
        "locatorY": 62.41935483870967
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "09f89d22-66bf-30d9-5964-1fcabda4c7ac",
        "x": 375,
        "y": 99.50000000000001,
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
            "id": "09f89d22-66bf-30d9-5964-1fcabda4c7ac-in0",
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
            "name": "09f89d22-66bf-30d9-5964-1fcabda4c7ac-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "09f89d22-66bf-30d9-5964-1fcabda4c7ac-out0",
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
            "name": "09f89d22-66bf-30d9-5964-1fcabda4c7ac-out0",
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
        "locatorY": 32.09677419354839
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "328dc0fe-9bec-78d8-2681-489f63b2a0b1",
        "x": 375,
        "y": 235.5,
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
            "id": "328dc0fe-9bec-78d8-2681-489f63b2a0b1-in0",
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
            "name": "328dc0fe-9bec-78d8-2681-489f63b2a0b1-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "328dc0fe-9bec-78d8-2681-489f63b2a0b1-out0",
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
            "name": "328dc0fe-9bec-78d8-2681-489f63b2a0b1-out0",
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
        "locatorY": 75.96774193548387
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_60b9d819-82a0-d86d-865b-7ebaaa66341b_jailhouseLayer1",
    "x": 516,
    "y": 145,
    "width": 386,
    "height": 306,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "60b9d819-82a0-d86d-865b-7ebaaa66341b",
      "layerText": "mode B",
      "enableAutoresize": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "60b9d819-82a0-d86d-865b-7ebaaa66341b",
    "ports": [],
    "bgColor": "#106EA7",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "89ca5726-61d2-2ef9-cc31-5009c691daf1",
    "x": 614,
    "y": 300,
    "width": 68,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "multilayered_60b9d819-82a0-d86d-865b-7ebaaa66341b_jailhouseLayer1",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "cf18c9e6-ea9b-46d0-16a4-377959545084",
    "x": 566,
    "y": 238,
    "width": 27.123046875,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "multilayered_60b9d819-82a0-d86d-865b-7ebaaa66341b_jailhouseLayer1",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "220",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "718f44b8-45e4-85fe-fc2d-56d75a2aa9b9",
    "x": 716,
    "y": 186,
    "width": 86,
    "height": 78.21264823944955,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "multilayered_60b9d819-82a0-d86d-865b-7ebaaa66341b_jailhouseLayer1",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_60b9d819-82a0-d86d-865b-7ebaaa66341b_jailhouseLayer0",
    "x": 516,
    "y": 145,
    "width": 386,
    "height": 306,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "60b9d819-82a0-d86d-865b-7ebaaa66341b",
      "layerText": "mode A",
      "enableAutoresize": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "60b9d819-82a0-d86d-865b-7ebaaa66341b",
    "ports": [],
    "bgColor": "#6FE023",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.ForLoop",
    "id": "cbd94ae8-4f5f-a3e4-893e-fe92de322b52",
    "x": 580,
    "y": 274,
    "width": 257,
    "height": 155,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isLoop": true
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_ForLoop",
    "composite": "multilayered_60b9d819-82a0-d86d-865b-7ebaaa66341b_jailhouseLayer0",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "d77c8409-4b17-1fe0-f81c-612349188516",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int"
        },
        "cssClass": "draw2d_InputPort",
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 20,
        "name": "iterationTerminal",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.XYRelPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "e53593be-3897-a6af-f294-3d65173cc322",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int"
        },
        "cssClass": "draw2d_OutputPort",
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 3,
        "dasharray": null,
        "maxFanOut": 20,
        "name": "iterationTerminalOutput",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.XYRelPortLocator"
      },
      {
        "type": "draw2d.InputPort",
        "id": "5996e14d-30af-6b80-3aea-6870b967d702-in0",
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
        "name": "5996e14d-30af-6b80-3aea-6870b967d702-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "5996e14d-30af-6b80-3aea-6870b967d702-out0",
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
        "name": "5996e14d-30af-6b80-3aea-6870b967d702-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      }
    ],
    "bgColor": "#F0F0F0",
    "color": "#0000FF",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "a5431904-4bd6-780c-6481-f1884364667b",
        "x": 100.9892578125,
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
        "id": "5996e14d-30af-6b80-3aea-6870b967d702",
        "x": 242,
        "y": 109.5,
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
            "id": "5996e14d-30af-6b80-3aea-6870b967d702-in0",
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
            "name": "5996e14d-30af-6b80-3aea-6870b967d702-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "5996e14d-30af-6b80-3aea-6870b967d702-out0",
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
            "name": "5996e14d-30af-6b80-3aea-6870b967d702-out0",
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
        "locatorY": 70.64516129032258
      }
    ]
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "8ae8ff80-5075-3a46-0ec2-d0ada6e7d239",
    "x": 670,
    "y": 327,
    "width": 86,
    "height": 78.21264823944955,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "cbd94ae8-4f5f-a3e4-893e-fe92de322b52",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "6210b774-3aed-8d38-fd5e-3920fcf84e05",
    "x": 535,
    "y": 242,
    "width": 21.5615234375,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "multilayered_60b9d819-82a0-d86d-865b-7ebaaa66341b_jailhouseLayer0",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "17",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "7775ee68-75ff-cb1b-b95c-421c8f25d602",
    "x": 660,
    "y": 172,
    "width": 68,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "multilayered_60b9d819-82a0-d86d-865b-7ebaaa66341b_jailhouseLayer0",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "7dc5164a-5ca7-f102-9dd4-5a115ec12f5e",
    "x": 421,
    "y": 91,
    "width": 44.79296875,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "string",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "multilayered_55ecd103-10e9-d2c9-290c-cd4a28af9488_jailhouseLayer1",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "mode B",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_31804323-ca14-1b39-165a-8fadde5059d8_jailhouseLayer2",
    "x": 1041,
    "y": 29,
    "width": 383,
    "height": 236,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "31804323-ca14-1b39-165a-8fadde5059d8",
      "layerText": "---"
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "31804323-ca14-1b39-165a-8fadde5059d8",
    "ports": [],
    "bgColor": "#817964",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.Jailhouse",
    "id": "multilayered_31804323-ca14-1b39-165a-8fadde5059d8_jailhouseLayer3",
    "x": 1041,
    "y": 29,
    "width": 383,
    "height": 236,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "owner": "31804323-ca14-1b39-165a-8fadde5059d8",
      "layerText": "---"
    },
    "cssClass": "GraphLang_Shapes_Basic_Jailhouse",
    "composite": "31804323-ca14-1b39-165a-8fadde5059d8",
    "ports": [],
    "bgColor": "#3A6211",
    "color": "#EB34C6",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "HoverConnection",
    "id": "4133f995-7ecb-56f0-e97b-c5d401d398fd",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626",
      "targetPortName": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 824.0234375,
        "y": 283.4391773146493
      },
      {
        "x": 890.51171875,
        "y": 283.4391773146493
      },
      {
        "x": 890.51171875,
        "y": 387
      },
      {
        "x": 957,
        "y": 387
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
      "node": "88ed89fe-729f-1123-5824-3c5cf528c039",
      "port": "errorOut"
    },
    "target": {
      "node": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
      "port": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "03490b8a-a1c7-83ff-41f7-7e9ed58949bb",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "328dc0fe-9bec-78d8-2681-489f63b2a0b1",
      "sourcePortName": "328dc0fe-9bec-78d8-2681-489f63b2a0b1-out0",
      "targetTunnel": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626",
      "targetPortName": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 919,
        "y": 386
      },
      {
        "x": 938,
        "y": 386
      },
      {
        "x": 938,
        "y": 387
      },
      {
        "x": 957,
        "y": 387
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
      "node": "60b9d819-82a0-d86d-865b-7ebaaa66341b",
      "port": "328dc0fe-9bec-78d8-2681-489f63b2a0b1-out0"
    },
    "target": {
      "node": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
      "port": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ef49cad9-1440-01a4-fc38-bce03a39baea",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "09f89d22-66bf-30d9-5964-1fcabda4c7ac",
      "sourcePortName": "09f89d22-66bf-30d9-5964-1fcabda4c7ac-out0",
      "targetTunnel": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626",
      "targetPortName": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 919,
        "y": 250
      },
      {
        "x": 938,
        "y": 250
      },
      {
        "x": 938,
        "y": 387
      },
      {
        "x": 957,
        "y": 387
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
      "node": "60b9d819-82a0-d86d-865b-7ebaaa66341b",
      "port": "09f89d22-66bf-30d9-5964-1fcabda4c7ac-out0"
    },
    "target": {
      "node": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
      "port": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3b9e5fcd-813d-afce-f51a-6e44392895be",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "82f20d25-220a-4bd2-6af2-f59cf1b70c55",
      "sourcePortName": "82f20d25-220a-4bd2-6af2-f59cf1b70c55-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 386,
        "y": 279
      },
      {
        "x": 446.1208544,
        "y": 279
      },
      {
        "x": 446.1208544,
        "y": 144.4079616000002
      },
      {
        "x": 506.24170879999997,
        "y": 144.4079616000002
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
      "node": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
      "port": "82f20d25-220a-4bd2-6af2-f59cf1b70c55-out0"
    },
    "target": {
      "node": "1b84d453-8035-24a6-8925-b332528dcf19",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a3c069e7-b4db-7c3c-244d-9d55cc803461",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "82f20d25-220a-4bd2-6af2-f59cf1b70c55",
      "sourcePortName": "82f20d25-220a-4bd2-6af2-f59cf1b70c55-out0",
      "targetTunnel": "3b012112-53b4-77b7-5264-cc0689386515",
      "targetPortName": "3b012112-53b4-77b7-5264-cc0689386515-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 386,
        "y": 279
      },
      {
        "x": 442.5,
        "y": 279
      },
      {
        "x": 442.5,
        "y": 344
      },
      {
        "x": 499,
        "y": 344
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
      "node": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
      "port": "82f20d25-220a-4bd2-6af2-f59cf1b70c55-out0"
    },
    "target": {
      "node": "60b9d819-82a0-d86d-865b-7ebaaa66341b",
      "port": "3b012112-53b4-77b7-5264-cc0689386515-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1c1efece-18fe-d073-81aa-ffb23a39cfdd",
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
        "x": 585.14,
        "y": 289.5
      },
      {
        "x": 629.0699999999999,
        "y": 289.5
      },
      {
        "x": 629.0699999999999,
        "y": 354.0477960154494
      },
      {
        "x": 673,
        "y": 354.0477960154494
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
      "node": "cbd94ae8-4f5f-a3e4-893e-fe92de322b52",
      "port": "iterationTerminalOutput"
    },
    "target": {
      "node": "8ae8ff80-5075-3a46-0ec2-d0ada6e7d239",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a4d76781-fd51-8a93-2a34-4fb5e742377d",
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
        "x": 597.8650390625,
        "y": 250
      },
      {
        "x": 608.05337393125,
        "y": 250
      },
      {
        "x": 608.05337393125,
        "y": 315.8866944000002
      },
      {
        "x": 618.2417088,
        "y": 315.8866944000002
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
      "node": "cf18c9e6-ea9b-46d0-16a4-377959545084",
      "port": "out1"
    },
    "target": {
      "node": "89ca5726-61d2-2ef9-cc31-5009c691daf1",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b0c75803-1a14-7bd3-43ee-d024f499a0d2",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceMultilayered": "4c700a77-f94d-1d01-e048-54f75bb4a385",
      "sourcePortName": "out1"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 195.85751953125,
        "y": 76
      },
      {
        "x": 283.078759765625,
        "y": 76
      },
      {
        "x": 283.078759765625,
        "y": 71
      },
      {
        "x": 370.3,
        "y": 71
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
      "node": "4c700a77-f94d-1d01-e048-54f75bb4a385",
      "port": "out1"
    },
    "target": {
      "node": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
      "port": "layerSelector"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5dd55b1d-9bc5-14a3-444a-ae3a31603db7",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626",
      "sourcePortName": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 987,
        "y": 387
      },
      {
        "x": 1045.75,
        "y": 387
      },
      {
        "x": 1045.75,
        "y": 387.44002606920776
      },
      {
        "x": 1104.5,
        "y": 387.44002606920776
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
      "node": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
      "port": "bcc92bc8-61bb-71bc-46b3-cf79a05f7626-out0"
    },
    "target": {
      "node": "8e561b47-38ab-6931-49e6-8e154bdfb17f",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ba9ed310-2ce2-3f2e-acb0-95119a246cf7",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "82f20d25-220a-4bd2-6af2-f59cf1b70c55",
      "targetPortName": "82f20d25-220a-4bd2-6af2-f59cf1b70c55-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 246.62328387499997,
        "y": 278.44002606920776
      },
      {
        "x": 301.3116419375,
        "y": 278.44002606920776
      },
      {
        "x": 301.3116419375,
        "y": 279
      },
      {
        "x": 356,
        "y": 279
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
      "node": "eb0c6af7-8898-1074-435b-dfdf1372758e",
      "port": "errorOut"
    },
    "target": {
      "node": "55ecd103-10e9-d2c9-290c-cd4a28af9488",
      "port": "82f20d25-220a-4bd2-6af2-f59cf1b70c55-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7a4cb753-294b-78be-0924-3b871c033992",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "5996e14d-30af-6b80-3aea-6870b967d702",
      "sourcePortName": "5996e14d-30af-6b80-3aea-6870b967d702-out0",
      "targetTunnel": "328dc0fe-9bec-78d8-2681-489f63b2a0b1",
      "targetPortName": "328dc0fe-9bec-78d8-2681-489f63b2a0b1-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 852,
        "y": 391
      },
      {
        "x": 870.5,
        "y": 391
      },
      {
        "x": 870.5,
        "y": 386
      },
      {
        "x": 889,
        "y": 386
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
      "node": "cbd94ae8-4f5f-a3e4-893e-fe92de322b52",
      "port": "5996e14d-30af-6b80-3aea-6870b967d702-out0"
    },
    "target": {
      "node": "60b9d819-82a0-d86d-865b-7ebaaa66341b",
      "port": "328dc0fe-9bec-78d8-2681-489f63b2a0b1-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "50cae99c-6761-dd04-d593-60c67efb79c0",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "09f89d22-66bf-30d9-5964-1fcabda4c7ac",
      "targetPortName": "09f89d22-66bf-30d9-5964-1fcabda4c7ac-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 801.0234375,
        "y": 250.43917731464933
      },
      {
        "x": 845.01171875,
        "y": 250.43917731464933
      },
      {
        "x": 845.01171875,
        "y": 250
      },
      {
        "x": 889,
        "y": 250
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
      "node": "718f44b8-45e4-85fe-fc2d-56d75a2aa9b9",
      "port": "errorOut"
    },
    "target": {
      "node": "60b9d819-82a0-d86d-865b-7ebaaa66341b",
      "port": "09f89d22-66bf-30d9-5964-1fcabda4c7ac-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "65cd82e8-2c33-dd51-7f5b-f3605bc5cd99",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "3b012112-53b4-77b7-5264-cc0689386515",
      "sourcePortName": "3b012112-53b4-77b7-5264-cc0689386515-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#666666",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 529,
        "y": 344
      },
      {
        "x": 573.6208544,
        "y": 344
      },
      {
        "x": 573.6208544,
        "y": 344.4079616000002
      },
      {
        "x": 618.2417088,
        "y": 344.4079616000002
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
      "node": "60b9d819-82a0-d86d-865b-7ebaaa66341b",
      "port": "3b012112-53b4-77b7-5264-cc0689386515-out0"
    },
    "target": {
      "node": "89ca5726-61d2-2ef9-cc31-5009c691daf1",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7b575171-89ee-2dc5-a13a-715d34c8ac22",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "5996e14d-30af-6b80-3aea-6870b967d702",
      "targetPortName": "5996e14d-30af-6b80-3aea-6870b967d702-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 755.0234375,
        "y": 391.4391773146493
      },
      {
        "x": 788.51171875,
        "y": 391.4391773146493
      },
      {
        "x": 788.51171875,
        "y": 391
      },
      {
        "x": 822,
        "y": 391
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
      "node": "8ae8ff80-5075-3a46-0ec2-d0ada6e7d239",
      "port": "errorOut"
    },
    "target": {
      "node": "cbd94ae8-4f5f-a3e4-893e-fe92de322b52",
      "port": "5996e14d-30af-6b80-3aea-6870b967d702-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0bb5459d-483b-da5c-dee0-79490437d96e",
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
        "x": 559.85751953125,
        "y": 254
      },
      {
        "x": 569.029259765625,
        "y": 254
      },
      {
        "x": 569.029259765625,
        "y": 289.5
      },
      {
        "x": 578.201,
        "y": 289.5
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
      "node": "6210b774-3aed-8d38-fd5e-3920fcf84e05",
      "port": "out1"
    },
    "target": {
      "node": "cbd94ae8-4f5f-a3e4-893e-fe92de322b52",
      "port": "iterationTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9e84cc67-55c2-e653-7716-6f885bb6f231",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceMultilayered": "7dc5164a-5ca7-f102-9dd4-5a115ec12f5e",
      "sourcePortName": "out1"
    },
    "cssClass": "HoverConnection",
    "composite": "multilayered_55ecd103-10e9-d2c9-290c-cd4a28af9488_jailhouseLayer1",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 474.92734375,
        "y": 103
      },
      {
        "x": 494.11367187499997,
        "y": 103
      },
      {
        "x": 494.11367187499997,
        "y": 160
      },
      {
        "x": 513.3,
        "y": 160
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
      "node": "7dc5164a-5ca7-f102-9dd4-5a115ec12f5e",
      "port": "out1"
    },
    "target": {
      "node": "60b9d819-82a0-d86d-865b-7ebaaa66341b",
      "port": "layerSelector"
    }
  },
  {
    "type": "HoverConnection",
    "id": "42228dbe-cffc-000b-cb3c-b95539a0337a",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "multilayered_55ecd103-10e9-d2c9-290c-cd4a28af9488_jailhouseLayer0",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 573.7700031999999,
        "y": 144.4079616000002
      },
      {
        "x": 657.8850015999999,
        "y": 144.4079616000002
      },
      {
        "x": 657.8850015999999,
        "y": 283.4391773146493
      },
      {
        "x": 742,
        "y": 283.4391773146493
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
      "node": "1b84d453-8035-24a6-8925-b332528dcf19",
      "port": "error_out"
    },
    "target": {
      "node": "88ed89fe-729f-1123-5824-3c5cf528c039",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "82d4088e-0a71-914b-387b-292761339b45",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "multilayered_60b9d819-82a0-d86d-865b-7ebaaa66341b_jailhouseLayer1",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 685.7700031999999,
        "y": 344.4079616000002
      },
      {
        "x": 702.3850015999999,
        "y": 344.4079616000002
      },
      {
        "x": 702.3850015999999,
        "y": 250.43917731464933
      },
      {
        "x": 719,
        "y": 250.43917731464933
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
      "node": "89ca5726-61d2-2ef9-cc31-5009c691daf1",
      "port": "error_out"
    },
    "target": {
      "node": "718f44b8-45e4-85fe-fc2d-56d75a2aa9b9",
      "port": "errorIn"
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
