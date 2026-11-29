Demo.File.WriteToFile = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.File.WriteToFile',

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
        shape = this.canvas.paper.path('M14,16L30,16L36,22L36,42L14,42Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Line
        shape = this.canvas.paper.path('M30,16L30,22L36,22');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M18,27L31,27');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M18,32L31,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M18,37L27,37');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Rectangle
        shape = this.canvas.paper.path('M36,38L46,24L50,27L40,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F3EC24","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M36,38L40,41L35,43Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");

        // Label
        shape = this.canvas.paper.text(0,0,'Demo');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Demo","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'file');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"file","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.ForLoop",
    "id": "9f6bc574-e5c8-2239-a79c-d40c02bf6909",
    "x": 576,
    "y": 357,
    "width": 189,
    "height": 147,
    "alpha": 0.4,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_ForLoop",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "661e2313-2534-212a-b785-0309d01103a7",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int",
          "value": 0,
          "status": 0,
          "executionOrder": -1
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
        "id": "1e1a159c-6e77-0e72-e2a0-2f8cdea74a5a",
        "width": 8,
        "height": 8,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int",
          "value": 0,
          "status": 0,
          "executionOrder": -1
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
        "id": "b46e4b9d-292f-e021-184d-f0c81e7c57b0-in0",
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
        "name": "b46e4b9d-292f-e021-184d-f0c81e7c57b0-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "b46e4b9d-292f-e021-184d-f0c81e7c57b0-out0",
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
        "name": "b46e4b9d-292f-e021-184d-f0c81e7c57b0-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      },
      {
        "type": "draw2d.InputPort",
        "id": "05824722-035e-a6d2-58e6-79338a3cdca0-in0",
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
        "name": "05824722-035e-a6d2-58e6-79338a3cdca0-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "05824722-035e-a6d2-58e6-79338a3cdca0-out0",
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
        "name": "05824722-035e-a6d2-58e6-79338a3cdca0-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      },
      {
        "type": "draw2d.InputPort",
        "id": "b99a7a77-319d-2b93-5b46-2b9b4a51855a-in0",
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
        "name": "b99a7a77-319d-2b93-5b46-2b9b4a51855a-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "b99a7a77-319d-2b93-5b46-2b9b4a51855a-out0",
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
        "name": "b99a7a77-319d-2b93-5b46-2b9b4a51855a-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      }
    ],
    "bgColor": "#F0F0F0",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "b46e4b9d-292f-e021-184d-f0c81e7c57b0",
        "x": -15,
        "y": 91.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "executionOrder": -1
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "b46e4b9d-292f-e021-184d-f0c81e7c57b0-in0",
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
            "name": "b46e4b9d-292f-e021-184d-f0c81e7c57b0-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "b46e4b9d-292f-e021-184d-f0c81e7c57b0-out0",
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
            "name": "b46e4b9d-292f-e021-184d-f0c81e7c57b0-out0",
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
        "locatorY": 62.244897959183675
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "05824722-035e-a6d2-58e6-79338a3cdca0",
        "x": -15,
        "y": 49.49999999999999,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "executionOrder": -1
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "05824722-035e-a6d2-58e6-79338a3cdca0-in0",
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
            "name": "05824722-035e-a6d2-58e6-79338a3cdca0-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "05824722-035e-a6d2-58e6-79338a3cdca0-out0",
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
            "name": "05824722-035e-a6d2-58e6-79338a3cdca0-out0",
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
        "locatorY": 33.6734693877551
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "b99a7a77-319d-2b93-5b46-2b9b4a51855a",
        "x": 174,
        "y": 91.5,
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
            "id": "b99a7a77-319d-2b93-5b46-2b9b4a51855a-in0",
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
            "name": "b99a7a77-319d-2b93-5b46-2b9b4a51855a-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "b99a7a77-319d-2b93-5b46-2b9b4a51855a-out0",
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
            "name": "b99a7a77-319d-2b93-5b46-2b9b4a51855a-out0",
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
        "locatorY": 62.244897959183675
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "d6825f97-a635-4f68-4af5-4b739be061b7",
    "x": 619,
    "y": 368,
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
    "composite": "9f6bc574-e5c8-2239-a79c-d40c02bf6909",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "-->some text<--",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwRaspiZero.File.fwrite",
    "id": "84eb251d-cac5-3785-5a96-672a4c16be18",
    "x": 641,
    "y": 419,
    "width": 81,
    "height": 60.928,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwRaspiZero_File_fwrite",
    "composite": "9f6bc574-e5c8-2239-a79c-d40c02bf6909",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.File.fopen",
    "id": "4c9f57d0-8d0c-39c3-5fe9-d21e32519a92",
    "x": 369,
    "y": 306,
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
    "id": "88e75b9d-5fd8-44bc-659a-fe0eb4e612cc",
    "x": 830,
    "y": 301,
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
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "2e794993-e2c8-619a-dd44-e2bb0c2d327c",
    "x": 469,
    "y": 248,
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
    "text": "5",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "9fa1626a-21cf-1eb8-f453-38bc71214a73",
    "x": 215,
    "y": 252,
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
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "fwrite_output_file.txt",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HoverConnection",
    "id": "af62f432-b0c7-a404-8a35-d9f90c58365d",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "b46e4b9d-292f-e021-184d-f0c81e7c57b0",
      "targetPortName": "b46e4b9d-292f-e021-184d-f0c81e7c57b0-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 456.9332899840001,
        "y": 361.2366556160001
      },
      {
        "x": 508.96664499200006,
        "y": 361.2366556160001
      },
      {
        "x": 508.96664499200006,
        "y": 456
      },
      {
        "x": 561,
        "y": 456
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
      "node": "4c9f57d0-8d0c-39c3-5fe9-d21e32519a92",
      "port": "errorOut"
    },
    "target": {
      "node": "9f6bc574-e5c8-2239-a79c-d40c02bf6909",
      "port": "b46e4b9d-292f-e021-184d-f0c81e7c57b0-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "44a91f3d-4441-949d-0cbd-f96bdbbd976c",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "b99a7a77-319d-2b93-5b46-2b9b4a51855a",
      "sourcePortName": "b99a7a77-319d-2b93-5b46-2b9b4a51855a-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 780,
        "y": 456
      },
      {
        "x": 805.297209984,
        "y": 456
      },
      {
        "x": 805.297209984,
        "y": 355.2366556160001
      },
      {
        "x": 830.594419968,
        "y": 355.2366556160001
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
      "node": "9f6bc574-e5c8-2239-a79c-d40c02bf6909",
      "port": "b99a7a77-319d-2b93-5b46-2b9b4a51855a-out0"
    },
    "target": {
      "node": "88e75b9d-5fd8-44bc-659a-fe0eb4e612cc",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d3a0b2dd-2620-1c14-6984-c6fc8ae06ae0",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "b46e4b9d-292f-e021-184d-f0c81e7c57b0",
      "sourcePortName": "b46e4b9d-292f-e021-184d-f0c81e7c57b0-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 591,
        "y": 456
      },
      {
        "x": 617.3810960640001,
        "y": 456
      },
      {
        "x": 617.3810960640001,
        "y": 477.2366556160001
      },
      {
        "x": 643.762192128,
        "y": 477.2366556160001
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
      "node": "9f6bc574-e5c8-2239-a79c-d40c02bf6909",
      "port": "b46e4b9d-292f-e021-184d-f0c81e7c57b0-out0"
    },
    "target": {
      "node": "84eb251d-cac5-3785-5a96-672a4c16be18",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f62d854f-920a-2eff-121c-2ea621ff9783",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "b99a7a77-319d-2b93-5b46-2b9b4a51855a",
      "targetPortName": "b99a7a77-319d-2b93-5b46-2b9b4a51855a-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 725.064580864,
        "y": 477.2366556160001
      },
      {
        "x": 737.5322904320001,
        "y": 477.2366556160001
      },
      {
        "x": 737.5322904320001,
        "y": 456
      },
      {
        "x": 750,
        "y": 456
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
      "node": "84eb251d-cac5-3785-5a96-672a4c16be18",
      "port": "errorOut"
    },
    "target": {
      "node": "9f6bc574-e5c8-2239-a79c-d40c02bf6909",
      "port": "b99a7a77-319d-2b93-5b46-2b9b4a51855a-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "fce20df7-0f3c-80fb-7c41-4c1023b756e7",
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
        "x": 486.85,
        "y": 260
      },
      {
        "x": 530.7635,
        "y": 260
      },
      {
        "x": 530.7635,
        "y": 371.7
      },
      {
        "x": 574.677,
        "y": 371.7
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
      "node": "2e794993-e2c8-619a-dd44-e2bb0c2d327c",
      "port": "out1"
    },
    "target": {
      "node": "9f6bc574-e5c8-2239-a79c-d40c02bf6909",
      "port": "iterationTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "83ed695d-49fa-6dc0-37c1-ff45e29588e0",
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
        "x": 456.9332899840001,
        "y": 321.5082081280001
      },
      {
        "x": 645.7638549760001,
        "y": 321.5082081280001
      },
      {
        "x": 645.7638549760001,
        "y": 315.5082081280001
      },
      {
        "x": 830.594419968,
        "y": 315.5082081280001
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
      "node": "4c9f57d0-8d0c-39c3-5fe9-d21e32519a92",
      "port": "fileRef"
    },
    "target": {
      "node": "88e75b9d-5fd8-44bc-659a-fe0eb4e612cc",
      "port": "fileRef"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3ae7cb8e-d539-d643-4f61-9db0c33cc5f3",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "05824722-035e-a6d2-58e6-79338a3cdca0",
      "targetPortName": "05824722-035e-a6d2-58e6-79338a3cdca0-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 456.9332899840001,
        "y": 321.5082081280001
      },
      {
        "x": 521,
        "y": 321.5082081280001
      },
      {
        "x": 521,
        "y": 414
      },
      {
        "x": 561,
        "y": 414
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
      "node": "4c9f57d0-8d0c-39c3-5fe9-d21e32519a92",
      "port": "fileRef"
    },
    "target": {
      "node": "9f6bc574-e5c8-2239-a79c-d40c02bf6909",
      "port": "05824722-035e-a6d2-58e6-79338a3cdca0-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "421822e3-97f2-afab-c0c0-63f290ec9df7",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "05824722-035e-a6d2-58e6-79338a3cdca0",
      "sourcePortName": "05824722-035e-a6d2-58e6-79338a3cdca0-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 591,
        "y": 414
      },
      {
        "x": 617.3810960640001,
        "y": 414
      },
      {
        "x": 617.3810960640001,
        "y": 435.008208128
      },
      {
        "x": 643.762192128,
        "y": 435.008208128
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
      "node": "9f6bc574-e5c8-2239-a79c-d40c02bf6909",
      "port": "05824722-035e-a6d2-58e6-79338a3cdca0-out0"
    },
    "target": {
      "node": "84eb251d-cac5-3785-5a96-672a4c16be18",
      "port": "fileRef"
    }
  },
  {
    "type": "HoverConnection",
    "id": "1a003e57-f7f3-1ade-0f3b-43a5707fc099",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF0000",
    "outlineStroke": 0,
    "outlineColor": "none",
    "dasharray": "-",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 339.30810546875,
        "y": 264
      },
      {
        "x": 354.701262718375,
        "y": 264
      },
      {
        "x": 354.701262718375,
        "y": 321.5082081280001
      },
      {
        "x": 370.094419968,
        "y": 321.5082081280001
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
      "node": "9fa1626a-21cf-1eb8-f453-38bc71214a73",
      "port": "out1"
    },
    "target": {
      "node": "4c9f57d0-8d0c-39c3-5fe9-d21e32519a92",
      "port": "fileName"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d10f91e7-b7b7-419c-3256-b79e4c47e73c",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "9f6bc574-e5c8-2239-a79c-d40c02bf6909",
    "stroke": 1.35,
    "color": "#FF0000",
    "outlineStroke": 0,
    "outlineColor": "none",
    "dasharray": "-",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 715.6328125,
        "y": 380
      },
      {
        "x": 735.6328125,
        "y": 380
      },
      {
        "x": 735.6328125,
        "y": 417.73199999999997
      },
      {
        "x": 623.762192128,
        "y": 417.73199999999997
      },
      {
        "x": 623.762192128,
        "y": 455.46399999999994
      },
      {
        "x": 643.762192128,
        "y": 455.46399999999994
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
      "node": "d6825f97-a635-4f68-4af5-4b739be061b7",
      "port": "out1"
    },
    "target": {
      "node": "84eb251d-cac5-3785-5a96-672a4c16be18",
      "port": "stringToWrite"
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
getPersistentAttributes: function(){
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

symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAO1klEQVR4AexdCWwURxb97YNwmCMJZxJBlIBRjEJwhHJgnF3sACJeWdyBhESEwKLgcBk2t4TQBuJEAWJbEEEMQoDEYm4QtzmWxQgB5j6NQLCI24DNYQI+iF+ZbmY8PcPMdDfTU/0tqqv61/3+o6r6d3VNBPEfI2AhAkwwC8HloomYYMwCSxFgglkKLxfOBGMOWIoAE8xSeLlwJli4ciBM2m2IYB06dHjITn4MjHDZEMGMVMx5nYGAKQTbv38/sZMPAzP+C5hCMDMawmXIiQATTE692qZXTDDbqELOhjDBPPTKAjMRYIKZiSaX5YEAE8wDEhaYiQATzEw0uSwPBJhgHpCwwEwEpCEYDL3PP/881alTx8M1aNCAkpOTad26dVRRUWEmflzWExCQhmBqP0GyTz75hIYMGaK5Tp060a5du6h37940duxYKisrU5OzbzECT5NgFneluvi4uDiaOnUqTZ8+XXPr16+nM2fOUEJCAv3xxx80Y8aM6sR8tRwB6QjmDbFmzZrRzJkzqXnz5pSVlUVnz571lpTlJiLgGIIBs1deeYV69uxJFy9epCNHjkCkuQsXLtCIESMI6zWs41q0aEE//PAD3b17V0uDwNChQ6lbt27i5X6vXr2oXr16Ys33/vvv06lTp+jmzZs0cuRIrZzOnTvT4cOHkVVzDx8+FOvBd955R+RFfW+88QYtXbpUujWiowimKAq9/fbbQtF79uwRPi779u0T8gULFtCwYcNo3rx59MEHH9CUKVOoX79+VFJSgmSaA5FALqzlZs+eTZ999hnl5+dT3759qUePHoJos2bNoi+++EIQcfDgwXTt2jWRH+SaNm2aWA8i/2+//Ua///67INqgQYPo+++/l2qN6CiCQcP169eHRxixELh37x5NmjSJ4G/evFkjFYgzf/582rZtG2VnZyOp5i5fviwIsnLlShowYICYcjEyFhYW0quvvkqrV68WcqwFx48fT8ePH9dGsd27d9PEiROpS5cutGXLFho+fDiBgFu3bhWjK+ravn27Vle4BxxHMKzBMCWpijtx4oQgUZ8+fahjx46qWPiY9uLj48V0VlxcLGS4REVFidEqMjISt4R7NW///v0pOjpayHF58803CaMWCIz73NxcqqysFNNvw4YNIRIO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",

});
