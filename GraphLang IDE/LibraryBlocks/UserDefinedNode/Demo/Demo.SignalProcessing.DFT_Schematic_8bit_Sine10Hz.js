Demo.SignalProcessing.DFT_Schematic_8bit_Sine10Hz = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.SignalProcessing.DFT_Schematic_8bit_Sine10Hz',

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
        shape = this.canvas.paper.path('M8,40L52,40');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M12,40L12,37');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":1.5,"ry":1.5,"cx":12,"cy":37,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");

        // Line
        shape = this.canvas.paper.path('M18,40L18,35');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":1.5,"ry":1.5,"cx":18,"cy":35,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");

        // Line
        shape = this.canvas.paper.path('M24,40L24,18');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":1.5,"ry":1.5,"cx":24,"cy":18,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");

        // Line
        shape = this.canvas.paper.path('M30,40L30,34');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":1.5,"ry":1.5,"cx":30,"cy":34,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");

        // Line
        shape = this.canvas.paper.path('M36,40L36,37');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":1.5,"ry":1.5,"cx":36,"cy":37,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");

        // Line
        shape = this.canvas.paper.path('M42,40L42,36');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":1.5,"ry":1.5,"cx":42,"cy":36,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");

        // Line
        shape = this.canvas.paper.path('M48,40L48,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":1.5,"ry":1.5,"cx":48,"cy":38,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");

        // Label
        shape = this.canvas.paper.text(0,0,'Demo');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Demo","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'DFT');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"DFT","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

/**
 *  DFT composed from GraphLang schematic vs. hand coded FFT node, same input:
 *  array of 100 8-bit samples (uint8_t) of 10 Hz sine wave, Fs = 100 Hz, x[n] = round(128 + 127 * sin(2*pi*10*n/100)).
 *      array -> GraphLang.SignalProcessing.FFT -> console           (hand coded C++/python FFT)
 *      array -> ArrayToDouble -> GraphLang.SignalProcessing.DFT -> console   (DFT built from nodes, open DFT node to see its schematic)
 *  Console prints 3 python lists: samples, FFT |X[k]|, DFT |X[k]| (order of lines follows execution order), both spectra are equal
 *  (difference ~1e-10), bin 0 = 12800 (DC offset 128), bins 10 and 90 = 6366.47 (10 Hz), frequency of bin k = k Hz.
 *  Plot with matplotlib same as in Demo.SignalProcessing.FFT_8bit_Sine10Hz.
 */
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.ArrayNode",
    "id": "array_samples",
    "x": 40,
    "y": 40,
    "width": 50.34765625,
    "height": 2420,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "isTerminal": false,
      "nodeLabel": "nodeLabel",
      "datatype": "uint8_t*",
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ArrayNode",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "93aeb901-9ced-cd8c-67e1-4ab8904e6747",
        "x": 0,
        "y": 2420,
        "width": 31.783203125,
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
        "text": "array",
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
        "id": "45b61c9f-0b1a-cc9a-1fcf-49db601b79b3",
        "x": 10,
        "y": 10,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "47fc094d-589c-fd80-8fd2-d4f14ac9643d",
        "x": 10,
        "y": 34,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "d44d69f1-eeba-c206-3431-723ff6c7911f",
        "x": 10,
        "y": 58,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "e7bbd5fc-705a-73e3-6b65-a7fa548ac985",
        "x": 10,
        "y": 82,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "24dee72a-74d9-7877-c5fb-7962281c5e4f",
        "x": 10,
        "y": 106,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "220eaa35-8f3b-4d9c-0bb0-40ba7b58d43c",
        "x": 10,
        "y": 130,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "09561758-04c0-8474-4734-852622abd392",
        "x": 10,
        "y": 154,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "f682905b-98a3-2bc1-dd1d-fd59c6b05c53",
        "x": 10,
        "y": 178,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "599c6c2d-136c-6c10-ff18-0711ec215daf",
        "x": 10,
        "y": 202,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "0415eed0-f598-97aa-2d1a-bf0563dfb82d",
        "x": 10,
        "y": 226,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "cba96c7e-bff9-3a82-b58a-7e11fd457032",
        "x": 10,
        "y": 250,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "053a4282-cec3-77b7-f439-71503dacd471",
        "x": 10,
        "y": 274,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "46addda2-10fb-192a-b7b5-c601a4b59e7d",
        "x": 10,
        "y": 298,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "0afadb20-77af-83d6-2d46-4ae8c77825b3",
        "x": 10,
        "y": 322,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "31812e04-dd00-4bfe-f501-946c3dbab4dc",
        "x": 10,
        "y": 346,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "bc654438-c2ab-64ae-7019-158f4d512366",
        "x": 10,
        "y": 370,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "1227970e-e897-89b7-d65d-08b03ca322f4",
        "x": 10,
        "y": 394,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "bec18646-95dd-ebe8-2fda-bf9d8bed0784",
        "x": 10,
        "y": 418,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "734df38e-1dc8-f501-29dd-aa887c2f3e87",
        "x": 10,
        "y": 442,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "92b20c07-5f3d-a854-714a-a417e38c45af",
        "x": 10,
        "y": 466,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "b3a88fc5-f8ac-8658-cfe9-272b2565dde3",
        "x": 10,
        "y": 490,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "033c7eb3-d96f-5c14-565c-09b124315c2a",
        "x": 10,
        "y": 514,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "7fbbca56-6ccf-4b18-2c35-b5b7dcaad3a1",
        "x": 10,
        "y": 538,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "71a5db39-75c6-af10-812d-74a9e6510822",
        "x": 10,
        "y": 562,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "61afff1d-9f68-25dd-0b0a-3fd37b345599",
        "x": 10,
        "y": 586,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "f65363ff-b69a-715d-e118-79638718f3ee",
        "x": 10,
        "y": 610,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "52c84712-0000-b2bb-0341-045ccb462891",
        "x": 10,
        "y": 634,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "e325ff24-8cc2-698a-5702-d99fb083d071",
        "x": 10,
        "y": 658,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "1ce1eb8f-27d6-1e7f-a7b3-954030b3f380",
        "x": 10,
        "y": 682,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "a5b3d42e-7828-648b-8093-54c1a0ca6dac",
        "x": 10,
        "y": 706,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "0da47dce-5c68-9b25-b945-2e96ac2c62e2",
        "x": 10,
        "y": 730,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "9b592ec7-d31d-b9c0-5f8b-2ab1ae9ef00d",
        "x": 10,
        "y": 754,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "17ea92d1-0122-973d-a090-83a1c0ad840b",
        "x": 10,
        "y": 778,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "30d0db40-565a-37c2-9761-c81ec97f4c27",
        "x": 10,
        "y": 802,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "e25f7c02-2f2b-a0f0-8254-be236e187b4e",
        "x": 10,
        "y": 826,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "2bd9fa37-e2bd-5787-87a9-baabc76d968b",
        "x": 10,
        "y": 850,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "cf6b4d10-b2c6-d642-5352-e719809322c0",
        "x": 10,
        "y": 874,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "97f129c7-61ad-3af4-3bf3-81450eb4361d",
        "x": 10,
        "y": 898,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "91756beb-3475-0eea-3068-35e399a21e23",
        "x": 10,
        "y": 922,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "c1d6763e-8d8f-945e-1df1-aa78fbcb204f",
        "x": 10,
        "y": 946,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "24df62e6-24b1-b6ea-e671-bb69ad18ea01",
        "x": 10,
        "y": 970,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "54b15295-3c5d-b82a-b44b-e011263c40ab",
        "x": 10,
        "y": 994,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "f2a2d510-b60c-a7a0-fb47-25fc1c1fb6a9",
        "x": 10,
        "y": 1018,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "d7fabbb0-df47-270e-02df-6d71d6a964bf",
        "x": 10,
        "y": 1042,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "32f6792b-d804-a5d2-6851-1ab233390945",
        "x": 10,
        "y": 1066,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "2d4cee71-2cd1-642d-43fc-77e00394ca25",
        "x": 10,
        "y": 1090,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "ddc94034-af99-6c4d-8e0e-6fb7b0bb4cf1",
        "x": 10,
        "y": 1114,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "e6e35fc5-d6b8-7505-095e-9200a9a2b5c0",
        "x": 10,
        "y": 1138,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "c9bb7093-3a7a-85d8-7186-700ac0697db2",
        "x": 10,
        "y": 1162,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "0ea25554-8136-301a-9ee6-217a9f0bbbf7",
        "x": 10,
        "y": 1186,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "1977b560-534f-97da-625e-b32323a655a8",
        "x": 10,
        "y": 1210,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "7d2acaa1-ce79-dcf5-91d7-cfc2752c948f",
        "x": 10,
        "y": 1234,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "592ca4b9-68b4-b44e-7315-e4ef50fef6c8",
        "x": 10,
        "y": 1258,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "0416cb59-b8a4-3175-864e-64159039229a",
        "x": 10,
        "y": 1282,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "d55a852e-c9aa-e117-9d56-b11efac59c30",
        "x": 10,
        "y": 1306,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "5b5febc1-a1c6-2091-5aa9-b41a182e4454",
        "x": 10,
        "y": 1330,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "440d1e59-1d29-fe2a-3679-f7aba1e5e58f",
        "x": 10,
        "y": 1354,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "a8b03c3d-b20a-5ae2-ed9d-69500b79bc65",
        "x": 10,
        "y": 1378,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "d4e1ddd3-5fbf-54ac-64b3-fb2b1ff7a501",
        "x": 10,
        "y": 1402,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "d3a9621a-c948-4e12-d2e7-7d0b9958882b",
        "x": 10,
        "y": 1426,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "af96be61-a96b-3936-9722-8d5776ec8c14",
        "x": 10,
        "y": 1450,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "5382198f-6a80-f75b-a4df-595a101a7b4c",
        "x": 10,
        "y": 1474,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "661055fd-6a46-29cb-0e2a-2eea504ec893",
        "x": 10,
        "y": 1498,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "93f3fdd1-f1c9-d2fa-878e-a30ee1cfcf42",
        "x": 10,
        "y": 1522,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "20450583-1352-53c5-3242-3650d23b90e3",
        "x": 10,
        "y": 1546,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "1c385699-0968-21d6-4ac9-f263672a6b34",
        "x": 10,
        "y": 1570,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "1b37cd5b-9481-e6dd-e828-bf29fca846fc",
        "x": 10,
        "y": 1594,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "8490949f-2cc5-0921-9a8c-1d112cc7b9c6",
        "x": 10,
        "y": 1618,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "f7b658d2-bc5b-4970-d1f9-707aa4972d50",
        "x": 10,
        "y": 1642,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "186bec21-e17e-e20e-4280-2ccd72867002",
        "x": 10,
        "y": 1666,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "0bff46f0-b448-81ee-19ca-fa27625996ad",
        "x": 10,
        "y": 1690,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "f1a15b79-7804-040a-865b-2d15b5d2df2f",
        "x": 10,
        "y": 1714,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "3c1dda96-0024-832d-e175-5e38953a94be",
        "x": 10,
        "y": 1738,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "8f877d86-fd49-783b-fd7c-5cc6b0d674d7",
        "x": 10,
        "y": 1762,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "4d97a2be-4c9c-51b3-b1c3-e3060018545f",
        "x": 10,
        "y": 1786,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "015e478b-82dc-df85-ceab-cbe6dcd9b3d3",
        "x": 10,
        "y": 1810,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "2b90f3f8-ecdf-df82-839f-fb5fbb5f10a9",
        "x": 10,
        "y": 1834,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "1a23c374-96f2-acdd-0231-a6788bd0c040",
        "x": 10,
        "y": 1858,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "2759c64e-d731-c55f-c0a7-ae40d98f104a",
        "x": 10,
        "y": 1882,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "194e1ee8-9a40-4227-04ff-8a19f0585643",
        "x": 10,
        "y": 1906,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "fcd14397-22f7-0a1c-2680-bcb9e58bfdcf",
        "x": 10,
        "y": 1930,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "6ca4b31f-7e3a-4737-7a4e-b5f539d006e3",
        "x": 10,
        "y": 1954,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "42b9bb9f-6be6-389f-3f01-927ef72e12a4",
        "x": 10,
        "y": 1978,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "9a0fc739-2d5c-1f3e-c47c-ee4fb055a41d",
        "x": 10,
        "y": 2002,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "72665d79-bf4f-5eea-e673-7b534b4ad710",
        "x": 10,
        "y": 2026,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "f01375ba-c44c-579f-1595-abd199960b88",
        "x": 10,
        "y": 2050,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "ca90a925-7b23-c488-40ff-4956bac0b442",
        "x": 10,
        "y": 2074,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "cab4f44c-cdde-462a-6110-6870a1a62a0f",
        "x": 10,
        "y": 2098,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "37842e66-aebf-32af-9682-b075f69fbaf2",
        "x": 10,
        "y": 2122,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "76a835f1-79d4-d3df-010d-a37e7d81f130",
        "x": 10,
        "y": 2146,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "cf76c321-8958-3e69-69d4-51db1608634a",
        "x": 10,
        "y": 2170,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "a8f60f6f-4758-7307-1aaf-88dcfd78b367",
        "x": 10,
        "y": 2194,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "21d49f03-d4e5-0949-34c7-9839b2a98254",
        "x": 10,
        "y": 2218,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "08f42c52-b077-871a-76b9-d5e5d9ca3b7f",
        "x": 10,
        "y": 2242,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "249",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "ac764d25-1724-9fe9-2ea6-a7d125492c40",
        "x": 10,
        "y": 2266,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "203",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "b7114200-a676-96a5-7fa2-f880d89823fe",
        "x": 10,
        "y": 2290,
        "width": 27.123046875,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "128",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "0bb8cf7a-a853-7078-32e3-0d13ca98d117",
        "x": 10,
        "y": 2314,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "e273c053-9162-9752-ac52-a6fa1096fd7d",
        "x": 10,
        "y": 2338,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "324a4b14-66ed-d606-6c66-01c3f94955e6",
        "x": 10,
        "y": 2362,
        "width": 16,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "7",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "e2fa636d-6167-51d0-9f8d-5b1ef7053e4a",
        "x": 10,
        "y": 2386,
        "width": 21.5615234375,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "uint8_t"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#636363",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "53",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      }
    ]
  },
  {
    "type": "GraphLang.SignalProcessing.FFT",
    "id": "node_fft",
    "x": 200,
    "y": 1230.5,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_SignalProcessing_FFT",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_samples",
    "x": 380,
    "y": 1138.5,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwRaspiZero_Console_output",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_magnitude",
    "x": 380,
    "y": 1221.5,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwRaspiZero_Console_output",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ArrayToDouble",
    "id": "c9ebdbb9-50e2-2836-05a3-8eed31141e14",
    "x": 200,
    "y": 1330,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ArrayToDouble",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.SignalProcessing.DFT",
    "id": "c8d3e0d9-e187-2df6-b832-cd3177d17124",
    "x": 340,
    "y": 1325,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_SignalProcessing_DFT",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "a8a0de21-b198-0903-c767-0269b8578f18",
    "x": 500,
    "y": 1320,
    "width": 69,
    "height": 55,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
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
    "id": "f6aac739-9698-f3df-f242-3e63131bf950",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 298,
        "y": 1360
      },
      {
        "x": 320,
        "y": 1360
      },
      {
        "x": 320,
        "y": 1343
      },
      {
        "x": 342,
        "y": 1343
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c9ebdbb9-50e2-2836-05a3-8eed31141e14",
      "port": "array_out"
    },
    "target": {
      "node": "c8d3e0d9-e187-2df6-b832-cd3177d17124",
      "port": "x"
    }
  },
  {
    "type": "HoverConnection",
    "id": "wire_fft_magnitude_to_console",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 298,
        "y": 1248.5
      },
      {
        "x": 379.5,
        "y": 1248.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "node_fft",
      "port": "out1"
    },
    "target": {
      "node": "node_out_magnitude",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "wire_samples_to_console",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 90.34765625,
        "y": 1250
      },
      {
        "x": 234.923828125,
        "y": 1250
      },
      {
        "x": 234.923828125,
        "y": 1165.5
      },
      {
        "x": 379.5,
        "y": 1165.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "array_samples",
      "port": "out1"
    },
    "target": {
      "node": "node_out_samples",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "wire_samples_to_fft",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 90.34765625,
        "y": 1250
      },
      {
        "x": 146.173828125,
        "y": 1250
      },
      {
        "x": 146.173828125,
        "y": 1248.5
      },
      {
        "x": 202,
        "y": 1248.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "array_samples",
      "port": "out1"
    },
    "target": {
      "node": "node_fft",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "cd2a5c84-8dd7-8c38-f1a2-72716539a3b0",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 90.34765625,
        "y": 1250
      },
      {
        "x": 146.173828125,
        "y": 1250
      },
      {
        "x": 146.173828125,
        "y": 1360
      },
      {
        "x": 202,
        "y": 1360
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "array_samples",
      "port": "out1"
    },
    "target": {
      "node": "c9ebdbb9-50e2-2836-05a3-8eed31141e14",
      "port": "array_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "32514518-fe25-cc9c-d74d-1228098caac9",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 438,
        "y": 1343
      },
      {
        "x": 468.75,
        "y": 1343
      },
      {
        "x": 468.75,
        "y": 1347
      },
      {
        "x": 499.5,
        "y": 1347
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c8d3e0d9-e187-2df6-b832-cd3177d17124",
      "port": "magnitude"
    },
    "target": {
      "node": "a8a0de21-b198-0903-c767-0269b8578f18",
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
