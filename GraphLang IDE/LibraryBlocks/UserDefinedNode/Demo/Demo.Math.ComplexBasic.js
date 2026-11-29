Demo.Math.ComplexBasic = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.Math.ComplexBasic',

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
        shape = this.canvas.paper.path('M10,38L50,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M14,42L14,15');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M14,38L38,21');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":38,"cy":21,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");

        // Label
        shape = this.canvas.paper.text(0,0,'z');
        shape.attr({"x":46,"y":20,"text-anchor":"middle","text":"z","font-size":11,"stroke":"none","fill":"#3572A5","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'a+bi');
        shape.attr({"x":41,"y":34,"text-anchor":"middle","text":"a+bi","font-size":7,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'Demo');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Demo","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'complex');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"complex","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

/**
 *  Demo with all GraphLang.Math.Complex nodes (C++ std::complex<double>, python complex/cmath), each result is printed to console.
 *  Inputs: zA = 1.5 + 0.5i, zB = 0.3 - 0.8i, Create(3.0, 4.0), Polar(2.0, pi/4).
 */
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "const_zA",
    "x": 30,
    "y": 300,
    "width": 70,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "std::complex<double>",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1.5 + 0.5i",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "const_zB",
    "x": 30,
    "y": 500,
    "width": 70,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "std::complex<double>",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "0.3 - 0.8i",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "const_re",
    "x": 30,
    "y": 40,
    "width": 30,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "double",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "3.0",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "const_im",
    "x": 30,
    "y": 90,
    "width": 30,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "double",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "4.0",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "const_r",
    "x": 30,
    "y": 150,
    "width": 30,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "double",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "2.0",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "const_th",
    "x": 30,
    "y": 200,
    "width": 126,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "double",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "0.7853981633974483",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Math.Complex.Create",
    "id": "node_cplx_create",
    "x": 260,
    "y": 30,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Create",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_create",
    "x": 420,
    "y": 33.0,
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
    "type": "GraphLang.Math.Complex.Polar",
    "id": "node_cplx_polar",
    "x": 260,
    "y": 105,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Polar",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_polar",
    "x": 420,
    "y": 108.0,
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
    "type": "GraphLang.Math.Complex.Real",
    "id": "node_cplx_real",
    "x": 260,
    "y": 180,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Real",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_real",
    "x": 420,
    "y": 178.0,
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
    "type": "GraphLang.Math.Complex.Imag",
    "id": "node_cplx_imag",
    "x": 260,
    "y": 255,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Imag",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_imag",
    "x": 420,
    "y": 253.0,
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
    "type": "GraphLang.Math.Complex.Abs",
    "id": "node_cplx_abs",
    "x": 260,
    "y": 330,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Abs",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_abs",
    "x": 420,
    "y": 328.0,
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
    "type": "GraphLang.Math.Complex.Arg",
    "id": "node_cplx_arg",
    "x": 260,
    "y": 405,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Arg",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_arg",
    "x": 420,
    "y": 403.0,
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
    "type": "GraphLang.Math.Complex.Norm",
    "id": "node_cplx_norm",
    "x": 260,
    "y": 480,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Norm",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_norm",
    "x": 420,
    "y": 478.0,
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
    "type": "GraphLang.Math.Complex.Conj",
    "id": "node_cplx_conj",
    "x": 260,
    "y": 555,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Conj",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_conj",
    "x": 420,
    "y": 553.0,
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
    "type": "GraphLang.Math.Complex.Proj",
    "id": "node_cplx_proj",
    "x": 260,
    "y": 630,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Proj",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_proj",
    "x": 420,
    "y": 628.0,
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
    "type": "GraphLang.Math.Complex.Exp",
    "id": "node_cplx_exp",
    "x": 260,
    "y": 705,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Exp",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_exp",
    "x": 420,
    "y": 703.0,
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
    "type": "GraphLang.Math.Complex.Log",
    "id": "node_cplx_log",
    "x": 590,
    "y": 30,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Log",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_log",
    "x": 750,
    "y": 28.0,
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
    "type": "GraphLang.Math.Complex.Log10",
    "id": "node_cplx_log10",
    "x": 590,
    "y": 105,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Log10",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_log10",
    "x": 750,
    "y": 103.0,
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
    "type": "GraphLang.Math.Complex.Sqrt",
    "id": "node_cplx_sqrt",
    "x": 590,
    "y": 180,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Sqrt",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_sqrt",
    "x": 750,
    "y": 178.0,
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
    "type": "GraphLang.Math.Complex.Add",
    "id": "node_cplx_add",
    "x": 590,
    "y": 255,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Add",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_add",
    "x": 750,
    "y": 258.0,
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
    "type": "GraphLang.Math.Complex.Subtract",
    "id": "node_cplx_subtract",
    "x": 590,
    "y": 330,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Subtract",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_subtract",
    "x": 750,
    "y": 333.0,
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
    "type": "GraphLang.Math.Complex.Multiply",
    "id": "node_cplx_multiply",
    "x": 590,
    "y": 405,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Multiply",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_multiply",
    "x": 750,
    "y": 408.0,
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
    "type": "GraphLang.Math.Complex.Divide",
    "id": "node_cplx_divide",
    "x": 590,
    "y": 480,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Divide",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_divide",
    "x": 750,
    "y": 483.0,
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
    "type": "GraphLang.Math.Complex.Pow",
    "id": "node_cplx_pow",
    "x": 590,
    "y": 555,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Pow",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_pow",
    "x": 750,
    "y": 558.0,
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
    "type": "GraphLang.Math.Complex.Sin",
    "id": "node_cplx_sin",
    "x": 590,
    "y": 630,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Sin",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_sin",
    "x": 750,
    "y": 628.0,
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
    "type": "GraphLang.Math.Complex.Cos",
    "id": "node_cplx_cos",
    "x": 590,
    "y": 705,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Cos",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_cos",
    "x": 750,
    "y": 703.0,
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
    "type": "GraphLang.Math.Complex.Tan",
    "id": "node_cplx_tan",
    "x": 920,
    "y": 30,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Tan",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_tan",
    "x": 1080,
    "y": 28.0,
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
    "type": "GraphLang.Math.Complex.Asin",
    "id": "node_cplx_asin",
    "x": 920,
    "y": 105,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Asin",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_asin",
    "x": 1080,
    "y": 103.0,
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
    "type": "GraphLang.Math.Complex.Acos",
    "id": "node_cplx_acos",
    "x": 920,
    "y": 180,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Acos",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_acos",
    "x": 1080,
    "y": 178.0,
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
    "type": "GraphLang.Math.Complex.Atan",
    "id": "node_cplx_atan",
    "x": 920,
    "y": 255,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Atan",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_atan",
    "x": 1080,
    "y": 253.0,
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
    "type": "GraphLang.Math.Complex.Sinh",
    "id": "node_cplx_sinh",
    "x": 920,
    "y": 330,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Sinh",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_sinh",
    "x": 1080,
    "y": 328.0,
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
    "type": "GraphLang.Math.Complex.Cosh",
    "id": "node_cplx_cosh",
    "x": 920,
    "y": 405,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Cosh",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_cosh",
    "x": 1080,
    "y": 403.0,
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
    "type": "GraphLang.Math.Complex.Tanh",
    "id": "node_cplx_tanh",
    "x": 920,
    "y": 480,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Tanh",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_tanh",
    "x": 1080,
    "y": 478.0,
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
    "type": "GraphLang.Math.Complex.Asinh",
    "id": "node_cplx_asinh",
    "x": 920,
    "y": 555,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Asinh",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_asinh",
    "x": 1080,
    "y": 553.0,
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
    "type": "GraphLang.Math.Complex.Acosh",
    "id": "node_cplx_acosh",
    "x": 920,
    "y": 630,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Acosh",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_acosh",
    "x": 1080,
    "y": 628.0,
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
    "type": "GraphLang.Math.Complex.Atanh",
    "id": "node_cplx_atanh",
    "x": 920,
    "y": 705,
    "width": 100,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Complex_Atanh",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "node_out_atanh",
    "x": 1080,
    "y": 703.0,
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
    "type": "HoverConnection",
    "id": "conn_node_cplx_create_out1_to_node_out_create_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_create",
      "port": "out1"
    },
    "target": {
      "node": "node_out_create",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_re_out1_to_node_cplx_create_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_re",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_create",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_im_out1_to_node_cplx_create_in2",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_im",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_create",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_polar_out1_to_node_out_polar_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_polar",
      "port": "out1"
    },
    "target": {
      "node": "node_out_polar",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_r_out1_to_node_cplx_polar_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_r",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_polar",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_th_out1_to_node_cplx_polar_in2",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_th",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_polar",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_real_out1_to_node_out_real_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_real",
      "port": "out1"
    },
    "target": {
      "node": "node_out_real",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_real_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_real",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_imag_out1_to_node_out_imag_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_imag",
      "port": "out1"
    },
    "target": {
      "node": "node_out_imag",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_imag_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_imag",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_abs_out1_to_node_out_abs_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_abs",
      "port": "out1"
    },
    "target": {
      "node": "node_out_abs",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_abs_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_abs",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_arg_out1_to_node_out_arg_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_arg",
      "port": "out1"
    },
    "target": {
      "node": "node_out_arg",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_arg_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_arg",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_norm_out1_to_node_out_norm_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_norm",
      "port": "out1"
    },
    "target": {
      "node": "node_out_norm",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_norm_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_norm",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_conj_out1_to_node_out_conj_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_conj",
      "port": "out1"
    },
    "target": {
      "node": "node_out_conj",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_conj_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_conj",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_proj_out1_to_node_out_proj_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_proj",
      "port": "out1"
    },
    "target": {
      "node": "node_out_proj",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_proj_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_proj",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_exp_out1_to_node_out_exp_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_exp",
      "port": "out1"
    },
    "target": {
      "node": "node_out_exp",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_exp_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_exp",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_log_out1_to_node_out_log_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_log",
      "port": "out1"
    },
    "target": {
      "node": "node_out_log",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_log_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_log",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_log10_out1_to_node_out_log10_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_log10",
      "port": "out1"
    },
    "target": {
      "node": "node_out_log10",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_log10_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_log10",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_sqrt_out1_to_node_out_sqrt_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_sqrt",
      "port": "out1"
    },
    "target": {
      "node": "node_out_sqrt",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_sqrt_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_sqrt",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_add_out1_to_node_out_add_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_add",
      "port": "out1"
    },
    "target": {
      "node": "node_out_add",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_add_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_add",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_add_in2",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_add",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_subtract_out1_to_node_out_subtract_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_subtract",
      "port": "out1"
    },
    "target": {
      "node": "node_out_subtract",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_subtract_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_subtract",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_subtract_in2",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_subtract",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_multiply_out1_to_node_out_multiply_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_multiply",
      "port": "out1"
    },
    "target": {
      "node": "node_out_multiply",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_multiply_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_multiply",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_multiply_in2",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_multiply",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_divide_out1_to_node_out_divide_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_divide",
      "port": "out1"
    },
    "target": {
      "node": "node_out_divide",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_divide_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_divide",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_divide_in2",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_divide",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_pow_out1_to_node_out_pow_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_pow",
      "port": "out1"
    },
    "target": {
      "node": "node_out_pow",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zA_out1_to_node_cplx_pow_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zA",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_pow",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_pow_in2",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_pow",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_sin_out1_to_node_out_sin_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_sin",
      "port": "out1"
    },
    "target": {
      "node": "node_out_sin",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_sin_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_sin",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_cos_out1_to_node_out_cos_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_cos",
      "port": "out1"
    },
    "target": {
      "node": "node_out_cos",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_cos_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_cos",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_tan_out1_to_node_out_tan_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_tan",
      "port": "out1"
    },
    "target": {
      "node": "node_out_tan",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_tan_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_tan",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_asin_out1_to_node_out_asin_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_asin",
      "port": "out1"
    },
    "target": {
      "node": "node_out_asin",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_asin_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_asin",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_acos_out1_to_node_out_acos_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_acos",
      "port": "out1"
    },
    "target": {
      "node": "node_out_acos",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_acos_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_acos",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_atan_out1_to_node_out_atan_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_atan",
      "port": "out1"
    },
    "target": {
      "node": "node_out_atan",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_atan_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_atan",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_sinh_out1_to_node_out_sinh_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_sinh",
      "port": "out1"
    },
    "target": {
      "node": "node_out_sinh",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_sinh_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_sinh",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_cosh_out1_to_node_out_cosh_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_cosh",
      "port": "out1"
    },
    "target": {
      "node": "node_out_cosh",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_cosh_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_cosh",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_tanh_out1_to_node_out_tanh_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_tanh",
      "port": "out1"
    },
    "target": {
      "node": "node_out_tanh",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_tanh_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_tanh",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_asinh_out1_to_node_out_asinh_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_asinh",
      "port": "out1"
    },
    "target": {
      "node": "node_out_asinh",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_asinh_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_asinh",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_acosh_out1_to_node_out_acosh_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_acosh",
      "port": "out1"
    },
    "target": {
      "node": "node_out_acosh",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_acosh_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_acosh",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_cplx_atanh_out1_to_node_out_atanh_Port",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "node_cplx_atanh",
      "port": "out1"
    },
    "target": {
      "node": "node_out_atanh",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_const_zB_out1_to_node_cplx_atanh_in1",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.OrthogonalSelectionFeedbackPolicy",
    "router": "draw2d.layout.connection.InteractiveManhattanConnectionRouter",
    "radius": 5,
    "source": {
      "node": "const_zB",
      "port": "out1"
    },
    "target": {
      "node": "node_cplx_atanh",
      "port": "in1"
    }
  }
],

setPersistentAttributes: function(memento){
    var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
    this._super(memento);
    this.setDimension(symbolWidth, symbolHeight);
},

symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAQAElEQVR4AeydCbxV0xfH13kNCJEhUYmKPhIVKZr8S/SpDI9EhniGpAw99DdUJORjLvqUTyVChpAiKsoUkeo1S0WDKNH0NP69pv/77tqn88679737uvfce865+33euufseZ+1f2ftddY5e+0MMX+GAx5ywADMQ+aaqkUMwAwKPOWAAZin7DWVG4AZDHjKAQMwT9lrKjcACyoGAtLvuABWr169PYbCz4N4sBwXwOJp2JRNDw4kBGCzZ88WQ+HjQSJugYQALBEdMXWEkwMGYOEcV99clQGYb4YinB0xACs0riYikRwwAEskN01dhThgAFaIJSYikRwwAEskN01dhThgAFaIJSYikRwIDcAw9B599NFyyCGHFKLy5cvLBRdcIBMmTJBdu3Ylkn+mrmI4EBqA6esEZJ06dZKbb77ZpsaNG8u0adPkiiuukHvuuUd27Nihs5ujxxxIJsA8vpS91deuXVteeOEFGTRokE0TJ06UZcuWSZMmTWTYsGEyePDgvZnNr+ccCB3AonHsuOOOkyFDhkilSpXkpZdekhUrVkTLauITyIG0ARg8q169umRmZsrq1atlwYIFRNm0atUq6datm6Cvoccdf/zx0rt3b9m6daudh5Nbb71VLrroIvVy//LLL5dDDz1U6XytWrWSX375RTZu3Ch33XWXXU/Tpk1l/vz5FLVpz549Sh8899xzVVnaq1u3rowePTp0OmJaAcyyLGnUqJEa6BkzZqgjP7NmzVLxI0eOlM6dO8sbb7whbdu2leeff146dOgg//zzD9lsAkiAC11u+PDhctNNN8nUqVPlyiuvlDZt2iigDR06VLp27aqAmJWVJWvXrlXlAVf//v2VPkj5AQMGyMsvv6yAdv3110uvXr1CpSOmFcAY4cMPP5yDILE42b59u/Tr1084fvHFFzaoAM6bb74pX3/9tQwcOJCsNq1Zs0YB5KOPPpKOHTuqKRfJuGTJEqlRo4aMGzdOxaML9ujRQ37++Wdbik2fPl369u0rLVq0kC+//FK6dOkiAPCrr75S0pW2pkyZYrcV9JO0Axg6GFOSHrhFixYpELVv314aNGigo9WRaa9+/fpqOsvNzVVx/JQuXVpJq1KlShEUwrrsVVddJWXKlFHx/Jx11lmC1ALAhN977z3Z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",

});
