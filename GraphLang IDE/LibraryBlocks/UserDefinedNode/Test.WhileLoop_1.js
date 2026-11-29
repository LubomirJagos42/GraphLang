Test.WhileLoop_1 = GraphLang.UserDefinedNode.extend({
NAME: "Test.WhileLoop_1",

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
        shape = this.canvas.paper.path('M14,20L46,20L46,38L14,38L14,24');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M10,28L14,24L18,28');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'?');
        shape.attr({"x":30,"y":30,"text-anchor":"middle","text":"?","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'Test');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Test","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'while');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"while","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

/********************************************************************************************************/
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
    "x": 472,
    "y": 136,
    "width": 290,
    "height": 250,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_WhileLayer",
    "ports": [],
    "bgColor": "#F0F0F0",
    "color": "#333333",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "5a8a5c56-19dc-ed1d-c0e2-a856adbd111c",
        "x": -15,
        "y": 158.22259136212625,
        "width": 30,
        "height": 15,
        "alpha": 0.4,
        "angle": -360,
        "userData": {
          "executionOrder": -1,
          "parentLoop": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b"
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "5a8a5c56-19dc-ed1d-c0e2-a856adbd111c-in0",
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
            "name": "5a8a5c56-19dc-ed1d-c0e2-a856adbd111c-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "5a8a5c56-19dc-ed1d-c0e2-a856adbd111c-out0",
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
            "name": "5a8a5c56-19dc-ed1d-c0e2-a856adbd111c-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#000000",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": "",
        "locator": "GraphLang.Utils.LeftRelPortLocator",
        "locatorX": 15,
        "locatorY": 63.2890365448505
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "de2a5d11-6086-9257-8238-0263a2db70ca",
        "x": 275,
        "y": 168.18936877076413,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "executionOrder": -1
        },
        "cssClass": "GraphLang_Shapes_Basic_RightTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "de2a5d11-6086-9257-8238-0263a2db70ca-in0",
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
            "name": "de2a5d11-6086-9257-8238-0263a2db70ca-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "de2a5d11-6086-9257-8238-0263a2db70ca-out0",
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
            "name": "de2a5d11-6086-9257-8238-0263a2db70ca-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#000000",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.RightRelPortLocator",
        "locatorX": 15,
        "locatorY": 67.27574750830566
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "2a021282-1f98-93c3-46c7-374d24c413d1",
        "x": 26.295336787564768,
        "y": -7.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 90,
        "userData": {
          "executionOrder": -1
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "2a021282-1f98-93c3-46c7-374d24c413d1-in0",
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
            "name": "2a021282-1f98-93c3-46c7-374d24c413d1-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "2a021282-1f98-93c3-46c7-374d24c413d1-out0",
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
            "name": "2a021282-1f98-93c3-46c7-374d24c413d1-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#4286F4",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.TopRelPortLocator",
        "locatorX": 9.067357512953368,
        "locatorY": 7.5
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "f51a0052-7d74-f433-2f40-1654800c1787",
    "x": 611,
    "y": 219,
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
    "composite": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "300",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.ArduinoLib.Node.waitUntilNextMs",
    "id": "a5040677-38d5-d6ee-791b-eb76d0a76e5e",
    "x": 627,
    "y": 268,
    "width": 135,
    "height": 71,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ArduinoLib_Node_waitUntilNextMs",
    "composite": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.FeedbackNode",
    "id": "18140c92-087c-0e0d-ebec-e7bd9fe74122",
    "x": 565,
    "y": 176,
    "width": 40,
    "height": 26,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_FeedbackNode",
    "composite": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "257caf10-e0dd-048c-1c8a-7e29568ece91",
    "x": 554,
    "y": 209,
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
    "composite": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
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
    "type": "GraphLang.ArduinoLib.Node.Add",
    "id": "52ded0bc-1857-d00b-886d-78490bd9ba1b",
    "x": 554,
    "y": 136,
    "width": 55,
    "height": 33,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ArduinoLib_Node_Add",
    "composite": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "ec5478f0-39f8-f601-0345-a43452ec469c",
    "x": 472,
    "y": 362,
    "width": 32.5615234375,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "bool",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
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
    "type": "Test.MultipleSerialPrint_1",
    "id": "16a24004-33ce-9842-74a3-699a7d6a384b",
    "x": 507,
    "y": 256,
    "width": 101,
    "height": 66,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "Test_MultipleSerialPrint_1",
    "composite": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.ClusterDatatypeNode2",
    "id": "c543e3e8-fc58-418f-eb78-9e7f9d8cb7c4",
    "x": 67,
    "y": 45,
    "width": 183,
    "height": 145,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isTerminal": true,
      "datatype": "clusterDatatype_c543e3e8fc58418feb789e7f9d8cb7c4_CustomSettings_1",
      "nodeLabel": "CustomSettings_1"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_ClusterDatatypeNode2",
    "bgColor": "#F0F0F0",
    "color": "#DD2241",
    "stroke": 3,
    "radius": 0,
    "dasharray": "-",
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.Label",
        "id": "ec062034-6e1c-4d68-42a0-fbb6999a7f64",
        "x": 37.46875,
        "y": 147,
        "width": 91.71875,
        "height": 21,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "type": "clusterDatatypeName"
        },
        "cssClass": "GraphLang_Shapes_Basic_Label",
        "ports": [],
        "bgColor": "#000000",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "CustomSettings_1",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor",
        "locator": "draw2d.layout.locator.BottomLocator"
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "d27581ce-63f7-9395-1ea8-a24cfbacbe30",
    "x": 154,
    "y": 139,
    "width": 32.6845703125,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false,
      "executionOrder": -1,
      "clusterItemIndex": "2",
      "nodeLabel": "serial_speed"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "c543e3e8-fc58-418f-eb78-9e7f9d8cb7c4",
    "bgColor": "#0000FF",
    "color": "#0000FF",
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
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "694dd9be-1f92-89c8-4efc-f5e1cbeaab6c",
    "x": 115,
    "y": 84,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false,
      "clusterItemIndex": "1",
      "nodeLabel": "start_counter",
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "c543e3e8-fc58-418f-eb78-9e7f9d8cb7c4",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "7",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.ArduinoLib.Node.Serial.begin",
    "id": "83271b08-197f-7833-d810-c6f2bf35abe4",
    "x": 290,
    "y": 246,
    "width": 88.701171875,
    "height": 80.91549715073495,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ArduinoLib_Node_Serial_begin",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.TerminalOutput",
    "id": "54f1c2ea-bbf9-695e-6c99-cd8bfb66061c",
    "x": 879,
    "y": 331,
    "width": 79.59375,
    "height": 25,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "isTerminal": true,
      "datatype": "errorDatatype"
    },
    "cssClass": "GraphLang_Shapes_Basic_TerminalOutput",
    "bgColor": "#626262",
    "color": "#FF0000",
    "stroke": 3,
    "radius": 0,
    "dasharray": "-",
    "text": "errorOutput_1",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HoverConnection",
    "id": "2360242e-353a-8307-f513-b2ccbac08ea1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#009900",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 510.50751953125,
        "y": 374
      },
      {
        "x": 634.8037597656249,
        "y": 374
      },
      {
        "x": 634.8037597656249,
        "y": 361
      },
      {
        "x": 759.0999999999999,
        "y": 361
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
      "node": "ec5478f0-39f8-f601-0345-a43452ec469c",
      "port": "out1"
    },
    "target": {
      "node": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "43017cf0-3185-8e0d-e050-aff17b678e3e",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "de2a5d11-6086-9257-8238-0263a2db70ca",
      "sourcePortName": "de2a5d11-6086-9257-8238-0263a2db70ca-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#000000",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 777,
        "y": 311.68936877076413
      },
      {
        "x": 828,
        "y": 311.68936877076413
      },
      {
        "x": 828,
        "y": 345
      },
      {
        "x": 879,
        "y": 345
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
      "node": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
      "port": "de2a5d11-6086-9257-8238-0263a2db70ca-out0"
    },
    "target": {
      "node": "54f1c2ea-bbf9-695e-6c99-cd8bfb66061c",
      "port": "out1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e933a441-f54f-bc74-8652-1bd25bc4fc09",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "5a8a5c56-19dc-ed1d-c0e2-a856adbd111c",
      "targetPortName": "5a8a5c56-19dc-ed1d-c0e2-a856adbd111c-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#000000",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 374.62328387499997,
        "y": 312.44002606920776
      },
      {
        "x": 415.8116419375,
        "y": 312.44002606920776
      },
      {
        "x": 415.8116419375,
        "y": 301.72259136212625
      },
      {
        "x": 457,
        "y": 301.72259136212625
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
      "node": "83271b08-197f-7833-d810-c6f2bf35abe4",
      "port": "errorOut"
    },
    "target": {
      "node": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
      "port": "5a8a5c56-19dc-ed1d-c0e2-a856adbd111c-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3ed38ca6-18e7-f3fa-8b82-80555cfc3fd3",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "5a8a5c56-19dc-ed1d-c0e2-a856adbd111c",
      "sourcePortName": "5a8a5c56-19dc-ed1d-c0e2-a856adbd111c-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#666666",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 487,
        "y": 301.72259136212625
      },
      {
        "x": 507.47326595170125,
        "y": 301.72259136212625
      },
      {
        "x": 507.47326595170125,
        "y": 309
      },
      {
        "x": 527.9465319034025,
        "y": 309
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
      "node": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
      "port": "5a8a5c56-19dc-ed1d-c0e2-a856adbd111c-out0"
    },
    "target": {
      "node": "16a24004-33ce-9842-74a3-699a7d6a384b",
      "port": "errorInput_1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "64df7fe7-c520-2af6-7b00-40e3c4de9e20",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "2a021282-1f98-93c3-46c7-374d24c413d1",
      "sourcePortName": "2a021282-1f98-93c3-46c7-374d24c413d1-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#666666",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 513.2953367875648,
        "y": 143.5
      },
      {
        "x": 513.2953367875648,
        "y": 289
      },
      {
        "x": 527.9465319034025,
        "y": 289
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 2,
      "toDir": 3
    },
    "source": {
      "node": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
      "port": "2a021282-1f98-93c3-46c7-374d24c413d1-out0"
    },
    "target": {
      "node": "16a24004-33ce-9842-74a3-699a7d6a384b",
      "port": "numberInput_2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "af783b48-d578-f854-5725-a82760768e1c",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "2a021282-1f98-93c3-46c7-374d24c413d1",
      "sourcePortName": "2a021282-1f98-93c3-46c7-374d24c413d1-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#666666",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 513.2953367875648,
        "y": 143.5
      },
      {
        "x": 513.2953367875648,
        "y": 145.09615384615384
      },
      {
        "x": 568.9099427052008,
        "y": 145.09615384615384
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 2,
      "toDir": 3
    },
    "source": {
      "node": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
      "port": "2a021282-1f98-93c3-46c7-374d24c413d1-out0"
    },
    "target": {
      "node": "52ded0bc-1857-d00b-886d-78490bd9ba1b",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "83c8bd0a-b698-0463-0345-034544987415",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#666666",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 581.8090425121518,
        "y": 303
      },
      {
        "x": 607.1545212560759,
        "y": 303
      },
      {
        "x": 607.1545212560759,
        "y": 320
      },
      {
        "x": 632.5,
        "y": 320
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
      "node": "16a24004-33ce-9842-74a3-699a7d6a384b",
      "port": "outputTerminal"
    },
    "target": {
      "node": "a5040677-38d5-d6ee-791b-eb76d0a76e5e",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e4ea5acd-97bd-a304-d3e8-f63de7b7e074",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "de2a5d11-6086-9257-8238-0263a2db70ca",
      "targetPortName": "de2a5d11-6086-9257-8238-0263a2db70ca-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#000000",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 763.5,
        "y": 324
      },
      {
        "x": 783.5,
        "y": 324
      },
      {
        "x": 783.5,
        "y": 317.84468438538204
      },
      {
        "x": 727,
        "y": 317.84468438538204
      },
      {
        "x": 727,
        "y": 311.68936877076413
      },
      {
        "x": 747,
        "y": 311.68936877076413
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
      "node": "a5040677-38d5-d6ee-791b-eb76d0a76e5e",
      "port": "out1"
    },
    "target": {
      "node": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
      "port": "de2a5d11-6086-9257-8238-0263a2db70ca-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "97648df3-b026-a1df-5782-95fffd000d37",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "2a021282-1f98-93c3-46c7-374d24c413d1",
      "targetPortName": "2a021282-1f98-93c3-46c7-374d24c413d1-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#7D1A4C",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 250,
        "y": 117.5
      },
      {
        "x": 513.2953367875648,
        "y": 117.5
      },
      {
        "x": 513.2953367875648,
        "y": 128.5
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 0
    },
    "source": {
      "node": "c543e3e8-fc58-418f-eb78-9e7f9d8cb7c4",
      "port": "clusterOutput"
    },
    "target": {
      "node": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
      "port": "2a021282-1f98-93c3-46c7-374d24c413d1-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ace4fe7c-249f-c185-6597-2d0ee58af792",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 564.9083328000002,
        "y": 180.2622950819672
      },
      {
        "x": 544.9083328000002,
        "y": 180.2622950819672
      },
      {
        "x": 544.9083328000002,
        "y": 154.40384615384616
      },
      {
        "x": 568.9099427052008,
        "y": 154.40384615384616
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 3,
      "toDir": 3
    },
    "source": {
      "node": "18140c92-087c-0e0d-ebec-e7bd9fe74122",
      "port": "out1"
    },
    "target": {
      "node": "52ded0bc-1857-d00b-886d-78490bd9ba1b",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6a146549-bc38-cf4c-177f-29f1773ec6c2",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 571.85,
        "y": 221
      },
      {
        "x": 585,
        "y": 221
      },
      {
        "x": 585,
        "y": 200.7
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 2
    },
    "source": {
      "node": "257caf10-e0dd-048c-1c8a-7e29568ece91",
      "port": "out1"
    },
    "target": {
      "node": "18140c92-087c-0e0d-ebec-e7bd9fe74122",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f577d91b-ca1f-f9d8-0a03-6dba065a6dc1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 642.8650390625,
        "y": 231
      },
      {
        "x": 662.8650390625,
        "y": 231
      },
      {
        "x": 662.8650390625,
        "y": 262
      },
      {
        "x": 612.5,
        "y": 262
      },
      {
        "x": 612.5,
        "y": 293
      },
      {
        "x": 632.5,
        "y": 293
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
      "node": "f51a0052-7d74-f433-2f40-1654800c1787",
      "port": "out1"
    },
    "target": {
      "node": "a5040677-38d5-d6ee-791b-eb76d0a76e5e",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a1d41866-6fa5-1f3b-1571-eae1fad6fb6c",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "b71c0003-2f7e-a9f3-7c74-e7d847a37e1b",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 603.2285777594884,
        "y": 149.75
      },
      {
        "x": 624.9639360000001,
        "y": 149.75
      },
      {
        "x": 624.9639360000001,
        "y": 180.2622950819672
      },
      {
        "x": 604.9639360000001,
        "y": 180.2622950819672
      }
    ],
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "routingMetaData": {
      "routedByUserInteraction": false,
      "fromDir": 1,
      "toDir": 1
    },
    "source": {
      "node": "52ded0bc-1857-d00b-886d-78490bd9ba1b",
      "port": "out1"
    },
    "target": {
      "node": "18140c92-087c-0e0d-ebec-e7bd9fe74122",
      "port": "in1"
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
