Demo.OCR.HandDraw_1 = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.OCR.HandDraw_1',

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
        shape = this.canvas.paper.path('M8,34L14,23L20,34L26,23L32,34');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Rectangle
        shape = this.canvas.paper.path('M34,38L46,22L50,25L38,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F3EC24","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M34,38L38,41L32,43Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");

        // Label
        shape = this.canvas.paper.text(0,0,'Demo');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Demo","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'OCR');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"OCR","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_4_2",
    "x": 30,
    "y": 60,
    "width": 29,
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
    "text": "4.2",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_77_19",
    "x": 30,
    "y": 130,
    "width": 43,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "float",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FFC300",
    "color": "#FAB700",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "77.19",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Math.Basic.Add",
    "id": "node_add",
    "x": 140,
    "y": 55,
    "width": 123.40234375,
    "height": 78,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Add",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_3_3",
    "x": 30,
    "y": 245,
    "width": 29,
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
    "text": "3.3",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Math.Basic.Divide",
    "id": "node_divide",
    "x": 320,
    "y": 190,
    "width": 84,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Divide",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_int_0",
    "x": 470,
    "y": 120,
    "width": 15,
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
    "text": "0",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "ConvertDatatype",
    "id": "node_to_int",
    "x": 455,
    "y": 190,
    "width": 68,
    "height": 38.467302572204574,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "ConvertDatatype",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "node_delay",
    "x": 590,
    "y": 185,
    "width": 68,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwArduino_Time_delay",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_800",
    "x": 720,
    "y": 70,
    "width": 29,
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
    "text": "800",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwRaspiZero.Time.waitUntilNextMs",
    "id": "node_raspi_delay",
    "x": 760,
    "y": 170,
    "width": 135,
    "height": 71,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_Time_waitUntilNextMs",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_9",
    "x": 30,
    "y": 340,
    "width": 15,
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
    "text": "9",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_true",
    "x": 30,
    "y": 400,
    "width": 36,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "bool",
      "isTerminal": false
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#009900",
    "color": "#009900",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "true",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwRaspiZero.IO.Digital.digitalWrite",
    "id": "node_digital_write",
    "x": 150,
    "y": 335,
    "width": 98,
    "height": 76.78911304473877,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_IO_Digital_digitalWrite",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_const_4_2_out1_to_node_add_in1",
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
      "node": "node_const_4_2",
      "port": "out1"
    },
    "target": {
      "node": "node_add",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_const_77_19_out1_to_node_add_in2",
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
      "node": "node_const_77_19",
      "port": "out1"
    },
    "target": {
      "node": "node_add",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_add_out1_to_node_divide_in1",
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
      "node": "node_add",
      "port": "out1"
    },
    "target": {
      "node": "node_divide",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_const_3_3_out1_to_node_divide_in2",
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
      "node": "node_const_3_3",
      "port": "out1"
    },
    "target": {
      "node": "node_divide",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_divide_out1_to_node_to_int_variableIn",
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
      "node": "node_divide",
      "port": "out1"
    },
    "target": {
      "node": "node_to_int",
      "port": "variableIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_const_int_0_out1_to_node_to_int_castDatatype",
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
      "node": "node_const_int_0",
      "port": "out1"
    },
    "target": {
      "node": "node_to_int",
      "port": "castDatatype"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_to_int_convertedVariable_to_node_delay_delay_ms",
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
      "node": "node_to_int",
      "port": "convertedVariable"
    },
    "target": {
      "node": "node_delay",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_digital_write_errorOut_to_node_delay_error_in",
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
      "node": "node_digital_write",
      "port": "errorOut"
    },
    "target": {
      "node": "node_delay",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_delay_error_out_to_node_raspi_delay_in2",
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
      "node": "node_delay",
      "port": "error_out"
    },
    "target": {
      "node": "node_raspi_delay",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_const_800_out1_to_node_raspi_delay_in1",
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
      "node": "node_const_800",
      "port": "out1"
    },
    "target": {
      "node": "node_raspi_delay",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_const_9_out1_to_node_digital_write_in1",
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
      "node": "node_const_9",
      "port": "out1"
    },
    "target": {
      "node": "node_digital_write",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_node_const_true_out1_to_node_digital_write_in2",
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
      "node": "node_const_true",
      "port": "out1"
    },
    "target": {
      "node": "node_digital_write",
      "port": "in2"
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

symbolPicture: "data:image/png;base64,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",

});
