Test.MultipleSerialPrint_1 = GraphLang.UserDefinedNode.extend({
NAME: "Test.MultipleSerialPrint_1",

init: function(attr, setter, getter)
{
     this._super($.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false}, attr), setter, getter);
     var port;
     port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
     port.setConnectionDirection(3);
     port.setBackgroundColor("#37B1DE");
     port.setName("numberInput_2");
     port.setMaxFanOut(20);

     port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
     port.setConnectionDirection(3);
     port.setBackgroundColor("#37B1DE");
     port.setName("errorInput_1");
     port.setMaxFanOut(20);

     port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 53.333333));
     port.setConnectionDirection(1);
     port.setBackgroundColor("#37B1DE");
     port.setName("outputTerminal");
     port.setMaxFanOut(20);

     this.persistPorts=false;
},

createShapeElement: function()
{
     var shape = this._super();
     this.originalWidth = 100;
     this.originalHeight = 60;
     return shape;
},

createSet: function(){
        this.canvas.paper.setStart();
        // BoundingBox
        shape = this.canvas.paper.path("M0,0 L100,0 L100,60 L0,60");
        shape.attr({"stroke":"none","stroke-width":0,"fill":"none"});
        shape.data("name","BoundingBox");

        // Line
        shape = this.canvas.paper.path('M0,20L20,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M0,44L20,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M80,32L100,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M32,15L68,15L68,41L32,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Label
        shape = this.canvas.paper.text(0,0,'>');
        shape.attr({"x":39,"y":22,"text-anchor":"middle","text":">","font-size":8,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Line
        shape = this.canvas.paper.path('M44,22L62,22');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'>');
        shape.attr({"x":39,"y":29,"text-anchor":"middle","text":">","font-size":8,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Line
        shape = this.canvas.paper.path('M44,29L58,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'>');
        shape.attr({"x":39,"y":36,"text-anchor":"middle","text":">","font-size":8,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Line
        shape = this.canvas.paper.path('M44,36L64,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'Test');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Test","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'print');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"print","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

/********************************************************************************************************/
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.ForLoop",
    "id": "3b13b484-3846-1104-d0f5-7464f06ffecd",
    "x": 341,
    "y": 178,
    "width": 172,
    "height": 190,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_ForLoop",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "4b5fe2ed-6dc5-37bb-9cf8-1cbc45ea7d45",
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
        "id": "c26fba40-8494-e752-8069-c0ca4e0661fd",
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
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 20,
        "name": "iterationTerminalOutput",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.XYRelPortLocator"
      },
      {
        "type": "draw2d.InputPort",
        "id": "69ca29f8-2ac2-eff3-f8e8-e079934eacce-in0",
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
        "name": "69ca29f8-2ac2-eff3-f8e8-e079934eacce-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "69ca29f8-2ac2-eff3-f8e8-e079934eacce-out0",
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
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "69ca29f8-2ac2-eff3-f8e8-e079934eacce-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      },
      {
        "type": "draw2d.InputPort",
        "id": "89e725c0-cddd-a0af-f2bb-360321b5b6d0-in0",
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
        "name": "89e725c0-cddd-a0af-f2bb-360321b5b6d0-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "89e725c0-cddd-a0af-f2bb-360321b5b6d0-out0",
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
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "89e725c0-cddd-a0af-f2bb-360321b5b6d0-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      },
      {
        "type": "draw2d.InputPort",
        "id": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c-in0",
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
        "name": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c-out0",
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
        "stroke": 1,
        "dasharray": null,
        "maxFanOut": 9007199254740991,
        "name": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c-out0",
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
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "69ca29f8-2ac2-eff3-f8e8-e079934eacce",
        "x": 157,
        "y": 121.49999999999999,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {},
        "cssClass": "GraphLang_Shapes_Basic_RightTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "69ca29f8-2ac2-eff3-f8e8-e079934eacce-in0",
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
            "name": "69ca29f8-2ac2-eff3-f8e8-e079934eacce-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "69ca29f8-2ac2-eff3-f8e8-e079934eacce-out0",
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
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "69ca29f8-2ac2-eff3-f8e8-e079934eacce-out0",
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
        "locatorY": 63.94736842105263
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "89e725c0-cddd-a0af-f2bb-360321b5b6d0",
        "x": -15,
        "y": 121.49999999999999,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {},
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "89e725c0-cddd-a0af-f2bb-360321b5b6d0-in0",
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
            "name": "89e725c0-cddd-a0af-f2bb-360321b5b6d0-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "89e725c0-cddd-a0af-f2bb-360321b5b6d0-out0",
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
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "89e725c0-cddd-a0af-f2bb-360321b5b6d0-out0",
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
        "locatorY": 63.94736842105263
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c",
        "x": -15,
        "y": 83.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {},
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c-in0",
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
            "name": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c-out0",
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
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c-out0",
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
        "locatorY": 43.94736842105263
      }
    ]
  },
  {
    "type": "GraphLang.ArduinoLib.Node.Serial.println",
    "id": "f180b3e2-d36b-cb6f-27cb-bf867a259c4e",
    "x": 394,
    "y": 242,
    "width": 86,
    "height": 78.21264823944955,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_ArduinoLib_Node_Serial_println",
    "composite": "3b13b484-3846-1104-d0f5-7464f06ffecd",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.ClusterDatatypeNode2",
    "id": "5faebde8-533c-4fec-995d-8b211c8a3856",
    "x": 174,
    "y": 272,
    "width": 120,
    "height": 70,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isTerminal": true,
      "datatype": "clusterDatatype_5faebde8533c4fec995d8b211c8a3856_errorInput_1",
      "nodeLabel": "errorInput_1"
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
        "id": "d2748d1c-4558-d03f-c0c1-a14a3bd461d1",
        "x": 22.3125,
        "y": 72,
        "width": 64.484375,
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
        "text": "errorInput_1",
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
    "id": "252b61da-4d43-a115-6637-e919ec2da5ae",
    "x": 190,
    "y": 311,
    "width": 67.453125,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "String",
      "isTerminal": false,
      "nodeLabel": "item_1"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "5faebde8-533c-4fec-995d-8b211c8a3856",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "NO_ERROR",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "9b50e801-b5e2-0859-d8ae-e3e3fee6b3ab",
    "x": 191,
    "y": 282,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false,
      "nodeLabel": "item_0"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "5faebde8-533c-4fec-995d-8b211c8a3856",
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
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "8656abb4-d110-2a74-172f-b4f97ce73d24",
    "x": 275,
    "y": 149,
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
    "type": "GraphLang.ArduinoLib.Node.Serial.println",
    "id": "6d4ff5d7-2512-9da5-a01b-5cf335270236",
    "x": 587,
    "y": 241,
    "width": 86,
    "height": 78.21264823944955,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_ArduinoLib_Node_Serial_println",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "a2e0898e-5e1d-daec-5759-0f14fa75d062",
    "x": 559,
    "y": 195,
    "width": 106.0859375,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "String",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "==> END OF BLOCK",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "e31bb224-daca-3b97-3123-cee23b4fbfbc",
    "x": 186,
    "y": 208,
    "width": 22.90625,
    "height": 25,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": true,
      "nodeLabel": "numberInput_2"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#0000FF",
    "color": "#DD2241",
    "stroke": 3,
    "radius": 0,
    "dasharray": "-",
    "text": "-1",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.TerminalOutput",
    "id": "c85349af-7aa2-930c-0dd1-7196f43cc856",
    "x": 772,
    "y": 284,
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
    "text": "outputTerminal",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HoverConnection",
    "id": "51de1aec-77bf-2c7e-061b-056b42aaae08",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "69ca29f8-2ac2-eff3-f8e8-e079934eacce",
      "targetPortName": "69ca29f8-2ac2-eff3-f8e8-e079934eacce-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#000000",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 479.0234375,
        "y": 306.4391773146493
      },
      {
        "x": 488.51171875,
        "y": 306.4391773146493
      },
      {
        "x": 488.51171875,
        "y": 307
      },
      {
        "x": 498,
        "y": 307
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
      "node": "f180b3e2-d36b-cb6f-27cb-bf867a259c4e",
      "port": "errorOut"
    },
    "target": {
      "node": "3b13b484-3846-1104-d0f5-7464f06ffecd",
      "port": "69ca29f8-2ac2-eff3-f8e8-e079934eacce-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2fd2af70-36f4-0630-3745-4f98022edd99",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "89e725c0-cddd-a0af-f2bb-360321b5b6d0",
      "sourcePortName": "89e725c0-cddd-a0af-f2bb-360321b5b6d0-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 356,
        "y": 307
      },
      {
        "x": 376.5,
        "y": 307
      },
      {
        "x": 376.5,
        "y": 306.4391773146493
      },
      {
        "x": 397,
        "y": 306.4391773146493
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
      "node": "3b13b484-3846-1104-d0f5-7464f06ffecd",
      "port": "89e725c0-cddd-a0af-f2bb-360321b5b6d0-out0"
    },
    "target": {
      "node": "f180b3e2-d36b-cb6f-27cb-bf867a259c4e",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "534d7797-e32b-c405-122d-eb2806a781a3",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c",
      "sourcePortName": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 356,
        "y": 269
      },
      {
        "x": 397,
        "y": 269.0477960154494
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
      "node": "3b13b484-3846-1104-d0f5-7464f06ffecd",
      "port": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c-out0"
    },
    "target": {
      "node": "f180b3e2-d36b-cb6f-27cb-bf867a259c4e",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "88caac5f-eb3e-62ba-4405-4491e8254f28",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "69ca29f8-2ac2-eff3-f8e8-e079934eacce",
      "sourcePortName": "69ca29f8-2ac2-eff3-f8e8-e079934eacce-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#666666",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 528,
        "y": 307
      },
      {
        "x": 559,
        "y": 307
      },
      {
        "x": 559,
        "y": 305.4391773146493
      },
      {
        "x": 590,
        "y": 305.4391773146493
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
      "node": "3b13b484-3846-1104-d0f5-7464f06ffecd",
      "port": "69ca29f8-2ac2-eff3-f8e8-e079934eacce-out0"
    },
    "target": {
      "node": "6d4ff5d7-2512-9da5-a01b-5cf335270236",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8f0bd049-50c0-3c06-6a13-56999ed1a97f",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 689.93828125,
        "y": 207
      },
      {
        "x": 709.93828125,
        "y": 207
      },
      {
        "x": 709.93828125,
        "y": 237.5238980077247
      },
      {
        "x": 570,
        "y": 237.5238980077247
      },
      {
        "x": 570,
        "y": 268.0477960154494
      },
      {
        "x": 590,
        "y": 268.0477960154494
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
      "node": "a2e0898e-5e1d-daec-5759-0f14fa75d062",
      "port": "out1"
    },
    "target": {
      "node": "6d4ff5d7-2512-9da5-a01b-5cf335270236",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "41f87a10-67ba-0844-8d35-9d6437730930",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c",
      "targetPortName": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 211.90546875,
        "y": 222
      },
      {
        "x": 268.952734375,
        "y": 222
      },
      {
        "x": 268.952734375,
        "y": 269
      },
      {
        "x": 326,
        "y": 269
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
      "node": "e31bb224-daca-3b97-3123-cee23b4fbfbc",
      "port": "out1"
    },
    "target": {
      "node": "3b13b484-3846-1104-d0f5-7464f06ffecd",
      "port": "8bad97e2-44c7-b5ed-7177-b5f2efc3e99c-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a8d44a0a-9011-faf5-7509-18a5c8b4761b",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "89e725c0-cddd-a0af-f2bb-360321b5b6d0",
      "targetPortName": "89e725c0-cddd-a0af-f2bb-360321b5b6d0-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#7D1A4C",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 294,
        "y": 307
      },
      {
        "x": 326,
        "y": 307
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
      "node": "5faebde8-533c-4fec-995d-8b211c8a3856",
      "port": "clusterOutput"
    },
    "target": {
      "node": "3b13b484-3846-1104-d0f5-7464f06ffecd",
      "port": "89e725c0-cddd-a0af-f2bb-360321b5b6d0-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f21467a7-cb1e-363b-bf28-0319ebb2dd70",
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
        "x": 292.85,
        "y": 161
      },
      {
        "x": 316.323,
        "y": 161
      },
      {
        "x": 316.323,
        "y": 197
      },
      {
        "x": 339.796,
        "y": 197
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
      "node": "8656abb4-d110-2a74-172f-b4f97ce73d24",
      "port": "out1"
    },
    "target": {
      "node": "3b13b484-3846-1104-d0f5-7464f06ffecd",
      "port": "iterationTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7d94ebd9-2592-7c6c-ca6d-eee86ed4df04",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#000000",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 672.0234375,
        "y": 305.4391773146493
      },
      {
        "x": 722.01171875,
        "y": 305.4391773146493
      },
      {
        "x": 722.01171875,
        "y": 298
      },
      {
        "x": 772,
        "y": 298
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
      "node": "6d4ff5d7-2512-9da5-a01b-5cf335270236",
      "port": "errorOut"
    },
    "target": {
      "node": "c85349af-7aa2-930c-0dd1-7196f43cc856",
      "port": "out1"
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
