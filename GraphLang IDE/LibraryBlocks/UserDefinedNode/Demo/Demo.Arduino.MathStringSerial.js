Demo.Arduino.MathStringSerial = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.Arduino.MathStringSerial',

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

        // Label
        shape = this.canvas.paper.text(0,0,'1+2');
        shape.attr({"x":30,"y":20,"text-anchor":"middle","text":"1+2","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Line
        shape = this.canvas.paper.path('M30,24L30,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M26,29L30,33L34,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'"3"');
        shape.attr({"x":30,"y":39,"text-anchor":"middle","text":"\"3\"","font-size":11,"stroke":"none","fill":"#00878F","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'Demo');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Demo","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'serial');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"serial","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

/**
 *  Demo using all restyled operator and Arduino nodes: GraphLang.Math.Basic Add, Subtract, Multiply, Divide, Abs, Not,
 *  HwArduino.String toStr, replace, replace2, HwArduino.Serial begin/println and HwArduinoNano.Serial begin/println.
 *  Computes |(7 + -3) * (7 - -3) / -3| = 13 and not false = true, converts them to text, puts them into template strings and prints them.
 *  Python output: "|7 + -3| * |7 - -3| / -3 = 13" and "not false = True" (C++/Arduino prints the same over Serial).
 */
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "k_baud1",
    "x": 40,
    "y": 40,
    "width": 32.6845703125,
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
    "color": "#4286F4",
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
    "type": "HwArduino.Serial.begin",
    "id": "ser_begin",
    "x": 160,
    "y": 20,
    "width": 100,
    "height": 60,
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
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "k_baud2",
    "x": 40,
    "y": 460,
    "width": 43.0654296875,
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
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "115200",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduinoNano.Serial.begin",
    "id": "nano_begin",
    "x": 160,
    "y": 440,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduinoNano_Serial_begin",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "k_seven",
    "x": 40,
    "y": 140,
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
    "color": "#4286F4",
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
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "k_minus3",
    "x": 40,
    "y": 200,
    "width": 19.330078125,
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
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "-3",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "k_flag",
    "x": 40,
    "y": 380,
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
    "type": "GraphLang.Math.Basic.Add",
    "id": "op_add",
    "x": 200,
    "y": 110,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Add",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Subtract",
    "id": "op_sub",
    "x": 200,
    "y": 190,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Subtract",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Multiply",
    "id": "op_mul",
    "x": 320,
    "y": 150,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Multiply",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Divide",
    "id": "op_div",
    "x": 440,
    "y": 190,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Divide",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Abs",
    "id": "op_abs",
    "x": 560,
    "y": 190,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Abs",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Math.Basic.Not",
    "id": "op_not",
    "x": 200,
    "y": 385,
    "width": 80,
    "height": 30,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Basic_Not",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.String.toStr",
    "id": "s_tostr1",
    "x": 700,
    "y": 205,
    "width": 80,
    "height": 30,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_String_toStr",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.String.toStr",
    "id": "s_tostr2",
    "x": 320,
    "y": 385,
    "width": 80,
    "height": 30,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_String_toStr",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "k_tmpl1",
    "x": 560,
    "y": 60,
    "width": 147.251953125,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "String",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "|7 + -3| * |7 - -3| / -3 = VALUE",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "k_key1",
    "x": 560,
    "y": 110,
    "width": 49.6005859375,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "String",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "VALUE",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "k_tmpl2",
    "x": 420,
    "y": 330,
    "width": 92.8671875,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "String",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "not false = FLAG",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "k_key2",
    "x": 420,
    "y": 360,
    "width": 43.66796875,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "String",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "FLAG",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.String.replace",
    "id": "s_replA",
    "x": 820,
    "y": 60,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_String_replace",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "ser_print",
    "x": 980,
    "y": 40,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.String.replace2",
    "id": "s_replB",
    "x": 600,
    "y": 330,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_String_replace2",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduinoNano.Serial.println",
    "id": "nano_print",
    "x": 980,
    "y": 320,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduinoNano_Serial_println",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HoverConnection",
    "id": "61dcd9de-5332-f138-a990-c53b08583011",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 91.95244140625,
        "y": 472
      },
      {
        "x": 125.976220703125,
        "y": 472
      },
      {
        "x": 125.976220703125,
        "y": 459.9999998
      },
      {
        "x": 160,
        "y": 459.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "k_baud2",
      "port": "out1"
    },
    "target": {
      "node": "nano_begin",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d49f52b0-25fa-a97b-c50f-8cc73bb14deb",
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
        "x": 260,
        "y": 483.9999998
      },
      {
        "x": 430,
        "y": 483.9999998
      },
      {
        "x": 430,
        "y": 378
      },
      {
        "x": 600,
        "y": 378
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "nano_begin",
      "port": "errorOut"
    },
    "target": {
      "node": "s_replB",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c82a1463-8b9f-eec2-1121-71302aa87f36",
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
        "x": 700,
        "y": 378
      },
      {
        "x": 840,
        "y": 378
      },
      {
        "x": 840,
        "y": 363.9999998
      },
      {
        "x": 980,
        "y": 363.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "s_replB",
      "port": "errorOut"
    },
    "target": {
      "node": "nano_print",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "714a423d-1138-aa58-da06-f3d6998195f4",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 700,
        "y": 342
      },
      {
        "x": 840,
        "y": 342
      },
      {
        "x": 840,
        "y": 339.9999998
      },
      {
        "x": 980,
        "y": 339.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "s_replB",
      "port": "out1"
    },
    "target": {
      "node": "nano_print",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a9dc3f87-3669-f3f7-62e6-9fcd55718f85",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 400,
        "y": 400
      },
      {
        "x": 590,
        "y": 400
      },
      {
        "x": 590,
        "y": 366
      },
      {
        "x": 600,
        "y": 366
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "s_tostr2",
      "port": "out1"
    },
    "target": {
      "node": "s_replB",
      "port": "in3"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9bcf00de-f233-9ddd-7a24-22a9960ee41e",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 920,
        "y": 72
      },
      {
        "x": 960,
        "y": 72
      },
      {
        "x": 960,
        "y": 60
      },
      {
        "x": 980,
        "y": 59.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "s_replA",
      "port": "out1"
    },
    "target": {
      "node": "ser_print",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9698c609-10d8-1775-b6e6-b191c272ebff",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 780,
        "y": 220
      },
      {
        "x": 810,
        "y": 220
      },
      {
        "x": 810,
        "y": 96
      },
      {
        "x": 820,
        "y": 96
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "s_tostr1",
      "port": "out1"
    },
    "target": {
      "node": "s_replA",
      "port": "in3"
    }
  },
  {
    "type": "HoverConnection",
    "id": "fa1f3cee-dc8b-f6fe-542c-13f4d4b90bd4",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#009900",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 78.50751953125001,
        "y": 392
      },
      {
        "x": 180,
        "y": 392
      },
      {
        "x": 180,
        "y": 400
      },
      {
        "x": 200,
        "y": 400
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "k_flag",
      "port": "out1"
    },
    "target": {
      "node": "op_not",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "85a4fc90-0996-8857-feee-1c1b10718bd2",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 520,
        "y": 220
      },
      {
        "x": 540,
        "y": 220
      },
      {
        "x": 540,
        "y": 210
      },
      {
        "x": 560,
        "y": 209.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "op_div",
      "port": "out1"
    },
    "target": {
      "node": "op_abs",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0ec45d15-3c42-fa95-2d0b-0b477e3bc463",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 400,
        "y": 180
      },
      {
        "x": 420,
        "y": 180
      },
      {
        "x": 420,
        "y": 204
      },
      {
        "x": 440,
        "y": 203.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "op_mul",
      "port": "out1"
    },
    "target": {
      "node": "op_div",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c1721233-d028-a889-25f0-c033bba6caca",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 280,
        "y": 140
      },
      {
        "x": 300,
        "y": 140
      },
      {
        "x": 300,
        "y": 164
      },
      {
        "x": 320,
        "y": 163.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "op_add",
      "port": "out1"
    },
    "target": {
      "node": "op_mul",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ac7558a9-cdff-1d50-fbc1-68f4ca977972",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 57.85,
        "y": 152
      },
      {
        "x": 180,
        "y": 152
      },
      {
        "x": 180,
        "y": 204
      },
      {
        "x": 200,
        "y": 203.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "k_seven",
      "port": "out1"
    },
    "target": {
      "node": "op_sub",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5a8fa8e7-1122-0622-1233-db45e04fbc5a",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 57.85,
        "y": 152
      },
      {
        "x": 180,
        "y": 152
      },
      {
        "x": 180,
        "y": 124
      },
      {
        "x": 200,
        "y": 123.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "k_seven",
      "port": "out1"
    },
    "target": {
      "node": "op_add",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c29ff09f-a1f8-f1e8-3278-5462125140b2",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 78.87255859375,
        "y": 52
      },
      {
        "x": 140,
        "y": 52
      },
      {
        "x": 140,
        "y": 40
      },
      {
        "x": 160,
        "y": 39.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "k_baud1",
      "port": "out1"
    },
    "target": {
      "node": "ser_begin",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3e1a99a9-19df-9d98-f98d-2eb82bc69135",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 280,
        "y": 220
      },
      {
        "x": 300,
        "y": 220
      },
      {
        "x": 300,
        "y": 196
      },
      {
        "x": 320,
        "y": 196.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "op_sub",
      "port": "out1"
    },
    "target": {
      "node": "op_mul",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "6e16cb77-230d-c0fe-8261-99fe25518b79",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 62.0458984375,
        "y": 212
      },
      {
        "x": 190,
        "y": 212
      },
      {
        "x": 190,
        "y": 156.0000002
      },
      {
        "x": 200,
        "y": 156.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "k_minus3",
      "port": "out1"
    },
    "target": {
      "node": "op_add",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c12fd43c-dcad-5dbd-740d-1fa2cf384d76",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 62.0458984375,
        "y": 212
      },
      {
        "x": 180,
        "y": 212
      },
      {
        "x": 180,
        "y": 236
      },
      {
        "x": 200,
        "y": 236.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "k_minus3",
      "port": "out1"
    },
    "target": {
      "node": "op_sub",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "59944838-83aa-01f0-4cff-15be1a3fce35",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 62.0458984375,
        "y": 212
      },
      {
        "x": 180,
        "y": 212
      },
      {
        "x": 180,
        "y": 257
      },
      {
        "x": 430,
        "y": 257
      },
      {
        "x": 430,
        "y": 236.0000002
      },
      {
        "x": 440,
        "y": 236.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "k_minus3",
      "port": "out1"
    },
    "target": {
      "node": "op_div",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "719b0e32-aacb-e659-74fd-01957ebafa3e",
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
        "x": 660,
        "y": 209.9999998
      },
      {
        "x": 680,
        "y": 210
      },
      {
        "x": 680,
        "y": 220
      },
      {
        "x": 700,
        "y": 220
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "op_abs",
      "port": "out1"
    },
    "target": {
      "node": "s_tostr1",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "96af1cc9-6689-e8e7-8d17-407b340a6124",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#009900",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 280,
        "y": 400
      },
      {
        "x": 320,
        "y": 400
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "op_not",
      "port": "out1"
    },
    "target": {
      "node": "s_tostr2",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5fb99920-1e3f-d2ab-c602-78391b4a9881",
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
        "x": 260,
        "y": 63.9999998
      },
      {
        "x": 553,
        "y": 64
      },
      {
        "x": 553,
        "y": 103
      },
      {
        "x": 790,
        "y": 103
      },
      {
        "x": 790,
        "y": 108
      },
      {
        "x": 820,
        "y": 108
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "ser_begin",
      "port": "errorOut"
    },
    "target": {
      "node": "s_replA",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ceebe81f-1282-e89a-6d20-2c22734e0faf",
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
        "x": 920,
        "y": 108
      },
      {
        "x": 960,
        "y": 108
      },
      {
        "x": 960,
        "y": 84
      },
      {
        "x": 980,
        "y": 83.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "s_replA",
      "port": "errorOut"
    },
    "target": {
      "node": "ser_print",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e2ad06bd-c1fb-7ec7-6127-ea29c8eefc81",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 733.9390625,
        "y": 72
      },
      {
        "x": 820,
        "y": 72
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "k_tmpl1",
      "port": "out1"
    },
    "target": {
      "node": "s_replA",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a0a79d91-b85a-2741-61c7-027b2abc82b6",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 610.8921875,
        "y": 122
      },
      {
        "x": 800,
        "y": 122
      },
      {
        "x": 800,
        "y": 84
      },
      {
        "x": 820,
        "y": 84
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "k_key1",
      "port": "out1"
    },
    "target": {
      "node": "s_replA",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c2b5ac36-485e-a562-c6b4-6b446b7e33e9",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 525.41015625,
        "y": 342
      },
      {
        "x": 600,
        "y": 342
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "k_tmpl2",
      "port": "out1"
    },
    "target": {
      "node": "s_replB",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "75a40d2e-f796-c253-0c45-3a4f2028b9c6",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 463.4109375,
        "y": 372
      },
      {
        "x": 570,
        "y": 372
      },
      {
        "x": 570,
        "y": 354
      },
      {
        "x": 600,
        "y": 354
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "k_key2",
      "port": "out1"
    },
    "target": {
      "node": "s_replB",
      "port": "in2"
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
