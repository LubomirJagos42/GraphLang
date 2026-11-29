Demo.DiagramFromCode.ComplexMethods = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.DiagramFromCode.ComplexMethods',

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
        shape = this.canvas.paper.path('M8,17L22,17L22,29L8,29Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M38,29L52,29L52,41L38,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Line
        shape = this.canvas.paper.path('M22,23L30,23L30,35L38,35');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'z');
        shape.attr({"x":15,"y":23,"text-anchor":"middle","text":"z","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'f');
        shape.attr({"x":45,"y":35,"text-anchor":"middle","text":"f","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'Demo');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Demo","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'diagram');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"diagram","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

/**
 *  Diagram reconstructed from generated C++ code (getCppCodeUsingTemplate_desktop): all GraphLang.Math.Complex nodes (std::complex<double>), each result printed to console.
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

symbolPicture: "data:image/png;base64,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",

});
