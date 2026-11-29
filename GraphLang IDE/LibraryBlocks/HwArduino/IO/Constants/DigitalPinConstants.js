HwArduino.IO.Constants.DigitalPinConstants = HwArduino.CommonParent.extend({
NAME: "HwArduino.IO.Constants.DigitalPinConstants",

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
        shape = this.canvas.paper.path('M18,19L42,19L42,39L18,39Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");

        // Line
        shape = this.canvas.paper.path('M22,15L22,19');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M22,39L22,43');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M30,15L30,19');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M30,39L30,43');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M38,15L38,19');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M38,39L38,43');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'D');
        shape.attr({"x":30,"y":29,"text-anchor":"middle","text":"D","font-size":10,"stroke":"none","fill":"#FFFFFF","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'Arduino');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Arduino","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'pins');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"pins","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.EnumNode",
    "id": "361198de-365a-43a3-a597-1aa30798c78e",
    "x": 78,
    "y": 109,
    "width": 236.984375,
    "height": 380,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "isTerminal": false,
      "isEnum": true,
      "nodeLabel": "ArduinoDigitalPins",
      "datatype": "int*"
    },
    "cssClass": "GraphLang_Shapes_Basic_EnumNode",
    "bgColor": "#F5DBA1",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "d964c4ab-2902-b4ce-172b-9171a7656f6a",
        "x": 0,
        "y": 380,
        "width": 33.015625,
        "height": 19,
        "alpha": 1,
        "angle": 0,
        "userData": {},
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "none",
        "color": "#1B1B1B",
        "stroke": 0,
        "radius": 0,
        "dasharray": null,
        "text": "enum",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#080808",
        "fontFamily": null,
        "locator": "draw2d.layout.locator.XYRelPortLocator",
        "locatorX": 0,
        "locatorY": 100
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "25dcafc6-2dac-8231-9f92-17c605ad26f9",
        "x": 10,
        "y": 10,
        "width": 22.796875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D1",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "8ae102d3-0fe6-fde1-85e3-d1be58cd8e3a",
        "x": 95.140625,
        "y": 10,
        "width": 61.71875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D1",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "c7799bb3-2dc1-7a82-5924-55be364f3b78",
        "x": 10,
        "y": 34,
        "width": 23.2216796875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D3",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "e746ee01-c59d-4076-42f4-8a7292022984",
        "x": 95.140625,
        "y": 34,
        "width": 62.142578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D3",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "a3c5c7e4-96a3-46d6-3c1f-f5b4eedcbd4a",
        "x": 10,
        "y": 58,
        "width": 23.2216796875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D4",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "1be69e16-be2d-6d41-fca5-e92a51aec7f6",
        "x": 95.140625,
        "y": 58,
        "width": 62.142578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D4",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "55d465d9-e32f-e2b8-e7f9-0352d3957b2d",
        "x": 10,
        "y": 82,
        "width": 23.2216796875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D5",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "71ff3d1f-c013-08e4-725d-b226706219a1",
        "x": 95.140625,
        "y": 82,
        "width": 62.142578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D5",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "440c675d-3e21-e6ad-9f2f-3a0b47b3ef65",
        "x": 10,
        "y": 106,
        "width": 23.2216796875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D6",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "28e229d6-d2f2-dbd3-77b5-831f00f30248",
        "x": 95.140625,
        "y": 106,
        "width": 62.142578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D6",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "b641822d-09e2-5726-fccf-93d928fcc77b",
        "x": 10,
        "y": 130,
        "width": 23.2216796875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "35c89973-0d2b-306e-bcee-888ad57b4a2a",
        "x": 95.140625,
        "y": 130,
        "width": 62.142578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "f8ded278-fa6b-e4aa-c6b5-a10493579b70",
        "x": 10,
        "y": 154,
        "width": 23.2216796875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D8",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "c9dadd26-3763-ebf4-d36d-a066453d0c9d",
        "x": 95.140625,
        "y": 154,
        "width": 62.142578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D8",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "6620729b-b953-64b6-7f7d-46270bc4468d",
        "x": 10,
        "y": 178,
        "width": 23.2216796875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D9",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "ed657f32-af44-2eef-4317-8284b7690d1f",
        "x": 95.140625,
        "y": 178,
        "width": 62.142578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D9",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "29aa80a3-4b17-52a3-1abf-6ace19d9d5e0",
        "x": 10,
        "y": 202,
        "width": 28.783203125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D10",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "83f701fc-5059-c772-863f-fcd1336c8f4d",
        "x": 95.140625,
        "y": 202,
        "width": 67.7041015625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D10",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "55d67e23-d866-eef9-f701-918a6ea117fb",
        "x": 10,
        "y": 226,
        "width": 27.609375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D11",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "97592d94-3ba7-96d8-9dca-e8ab111991cb",
        "x": 95.140625,
        "y": 226,
        "width": 66.53125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D11",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "c63d669c-2b37-065a-c83d-dbb2bcdb2331",
        "x": 10,
        "y": 250,
        "width": 28.783203125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D12",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "80282b5e-a6ba-c6a6-8111-a2522caeacb6",
        "x": 95.140625,
        "y": 250,
        "width": 67.7041015625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D12",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "f7188f0f-27dd-17c4-642f-ae52c86a5437",
        "x": 10,
        "y": 274,
        "width": 28.783203125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D13",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "85175438-3c29-88f3-e3e9-4a2af0f505e9",
        "x": 95.140625,
        "y": 274,
        "width": 67.7041015625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D13",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "75b01a24-ba5e-dec4-d70c-eaa403f51b86",
        "x": 10,
        "y": 298,
        "width": 28.783203125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D14",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "9dba6575-aa00-6290-d4cf-82edecc08817",
        "x": 95.140625,
        "y": 298,
        "width": 67.7041015625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D14",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "f4780464-47fe-662c-cda6-ec32932b1361",
        "x": 10,
        "y": 322,
        "width": 28.783203125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "D15",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "1054386c-52e3-ee8d-dbb2-028529e134b2",
        "x": 95.140625,
        "y": 322,
        "width": 67.7041015625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_D15",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "7d660e40-c446-7405-fdb8-1d543ad5cef2",
        "x": 10,
        "y": 346,
        "width": 72.625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "LED_BUILTIN",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "77b1e628-a987-5559-a66c-5106974a6ca9",
        "x": 95.140625,
        "y": 346,
        "width": 111.546875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "arduino_LED_BUILTIN",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "GraphLang.Shapes.Basic.Label",
        "id": "3a8c8a1b-6bd4-0dda-c46d-febd5fde539f",
        "x": 63.9609375,
        "y": -26,
        "width": 92.71875,
        "height": 21,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "type": "nodeLabel"
        },
        "cssClass": "GraphLang_Shapes_Basic_Label",
        "ports": [],
        "bgColor": "#000000",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "ArduinoDigitalPins",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor",
        "locator": "draw2d.layout.locator.TopLocator"
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.EnumNode",
    "id": "ecdf42bf-82b1-506c-d325-fa4c60809e6d",
    "x": 347,
    "y": 107,
    "width": 112.01953125,
    "height": 380,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "isTerminal": false,
      "isEnum": true,
      "nodeLabel": "StmDigitalPins",
      "datatype": "int*"
    },
    "cssClass": "GraphLang_Shapes_Basic_EnumNode",
    "bgColor": "#F5DBA1",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "320361c8-d981-d18c-e440-9177aff8fe78",
        "x": 0,
        "y": 380,
        "width": 33.015625,
        "height": 19,
        "alpha": 1,
        "angle": 0,
        "userData": {},
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "none",
        "color": "#1B1B1B",
        "stroke": 0,
        "radius": 0,
        "dasharray": null,
        "text": "enum",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#080808",
        "fontFamily": null,
        "locator": "draw2d.layout.locator.XYRelPortLocator",
        "locatorX": 0,
        "locatorY": 100
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "e61382e1-74df-10a2-8474-801c3ff67ac2",
        "x": 10,
        "y": 10,
        "width": 28.171875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PA1",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "803e6cd8-d50a-7324-42ff-d10c7ee2fc52",
        "x": 43.0078125,
        "y": 10,
        "width": 49.84375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PA1",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "2a69fe5e-1ea5-0912-d810-458c36dbca3c",
        "x": 10,
        "y": 34,
        "width": 28.59765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PA2",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "a94e6bdf-1c2a-54c5-8117-a8c7f0b5e0e1",
        "x": 43.0078125,
        "y": 34,
        "width": 50.267578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PA2",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "e72f0cba-d8ed-743c-fd2e-cd4af9958012",
        "x": 10,
        "y": 58,
        "width": 28.59765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PA3",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "bc18df86-5afb-9687-6b06-0caa971be270",
        "x": 43.0078125,
        "y": 58,
        "width": 50.267578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PA3",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "73bbf933-118d-1803-ffe0-00ee58926d9d",
        "x": 10,
        "y": 82,
        "width": 28.59765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PA4",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "90b2e8a8-1375-93a2-acab-36f7ec171a9f",
        "x": 43.0078125,
        "y": 82,
        "width": 50.267578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PA4",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "6dde776a-389b-2295-416a-aab5144d357e",
        "x": 10,
        "y": 106,
        "width": 28.59765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PA5",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "9dea1984-4d48-6292-f0ac-2a6d0fb8447e",
        "x": 43.0078125,
        "y": 106,
        "width": 50.267578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PA5",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "8dc0282f-2465-25ef-2f66-f04cbbf6446e",
        "x": 10,
        "y": 130,
        "width": 28.59765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PA6",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "f7d45ae0-b951-e981-f036-1be5b848566c",
        "x": 43.0078125,
        "y": 130,
        "width": 50.267578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PA6",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "0fc7a514-7dac-fd17-f0fc-89cd6c9afb6c",
        "x": 10,
        "y": 154,
        "width": 28.59765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PA7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "3cb0645f-6a97-8150-4225-b0c5c340f37b",
        "x": 43.0078125,
        "y": 154,
        "width": 50.267578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PA7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "7ed720a2-3551-6841-ab6f-77126261fe1a",
        "x": 10,
        "y": 178,
        "width": 29.33984375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PB0",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "ccf2a5a2-aa92-b417-b8a6-599c81f54b91",
        "x": 43.0078125,
        "y": 178,
        "width": 51.009765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PB0",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "d24762ed-dd07-ac9d-f94a-043d65eef7c3",
        "x": 10,
        "y": 202,
        "width": 28.90625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PB1",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "9037af62-0190-84ae-fa5f-1b2dd06b81b5",
        "x": 43.0078125,
        "y": 202,
        "width": 50.578125,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PB1",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "6c6e46d3-9e65-7fc5-1b43-f44275e50226",
        "x": 10,
        "y": 226,
        "width": 29.33984375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PB2",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "60bee231-86fd-f85c-f36d-c2debafd62f5",
        "x": 43.0078125,
        "y": 226,
        "width": 51.009765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PB2",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "849edc53-7de1-be88-87da-d5d3ce64449e",
        "x": 10,
        "y": 250,
        "width": 29.33984375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PB3",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "b5a4cf25-a5e1-b801-21a6-0a90177a92c4",
        "x": 43.0078125,
        "y": 250,
        "width": 51.009765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PB3",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "ab091b2c-d6c9-ca1c-b99b-4a4368d359b2",
        "x": 10,
        "y": 274,
        "width": 29.33984375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PB4",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "5dadd10c-740d-a244-b8c5-0ccef9e39ce1",
        "x": 43.0078125,
        "y": 274,
        "width": 51.009765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PB4",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "eb1fc25e-9cd6-3c1d-e7af-80d7fd272aa3",
        "x": 10,
        "y": 298,
        "width": 29.33984375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PB5",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "b545317e-221d-7ed0-d3d8-ebf44a45c90c",
        "x": 43.0078125,
        "y": 298,
        "width": 51.009765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PB5",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "eb87bd18-b532-ac17-bd87-fbcc497450a6",
        "x": 10,
        "y": 322,
        "width": 29.33984375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PB6",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "1a996f72-e3ad-cf66-1bde-724dc6b8b0e8",
        "x": 43.0078125,
        "y": 322,
        "width": 51.009765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PB6",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "9e737b13-4524-0732-4f1e-cb7de4a73252",
        "x": 10,
        "y": 346,
        "width": 29.33984375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "PB7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "b868a55b-80d9-ceb2-727c-4f806a9505ab",
        "x": 43.0078125,
        "y": 346,
        "width": 51.009765625,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int*",
          "isInternalEnumItem": true
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "stm_PB7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "GraphLang.Shapes.Basic.Label",
        "id": "e1e06d48-8eb2-935a-0106-bfd4f4a61032",
        "x": 11.994140625,
        "y": -26,
        "width": 75.03125,
        "height": 21,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "type": "nodeLabel"
        },
        "cssClass": "GraphLang_Shapes_Basic_Label",
        "ports": [],
        "bgColor": "#000000",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "StmDigitalPins",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor",
        "locator": "draw2d.layout.locator.TopLocator"
      }
    ]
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
