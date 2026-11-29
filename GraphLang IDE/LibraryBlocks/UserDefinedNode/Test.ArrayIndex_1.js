Test.ArrayIndex_1 = GraphLang.UserDefinedNode.extend({
NAME: "Test.ArrayIndex_1",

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
        shape = this.canvas.paper.path('M12,28L24,28L24,40L12,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M24,28L36,28L36,40L24,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F3EC24","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M36,28L48,28L48,40L36,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Line
        shape = this.canvas.paper.path('M30,15L30,26');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M26,22L30,26L34,22');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'Test');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Test","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'index');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"index","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.ArrayIndex",
    "id": "ceef2f14-360c-1e5d-13cf-eaf897b26944",
    "x": 634,
    "y": 246,
    "width": 54.975581388799924,
    "height": 22.861321011200232,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Basic_Shapes_ArrayIndex",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.ArrayNode",
    "id": "dabb66a2-3c6c-ae65-e332-4e67d2f71d0e",
    "x": 475,
    "y": 138,
    "width": 37,
    "height": 89,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "isTerminal": false,
      "nodeLabel": "nodeLabel",
      "datatype": "int*",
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
        "id": "ab03f898-ca39-5630-5a6f-6d649c63c3be",
        "x": 10,
        "y": 10,
        "width": 17,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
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
        "type": "draw2d.shape.basic.Label",
        "id": "e5068788-5f1d-6f9d-3fe6-7208edbea484",
        "x": 10,
        "y": 34,
        "width": 17,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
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
        "type": "draw2d.shape.basic.Label",
        "id": "01b945c3-cb4f-8af2-0ccb-b1efb0c86e62",
        "x": 10,
        "y": 58,
        "width": 17,
        "height": 24,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "int"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#0000FF",
        "color": "#1B1B1B",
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
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "233f52a9-d148-7f1d-8b14-a54808fe6e8d",
    "x": 382,
    "y": 287,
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
    "text": "7",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Math.Basic.Divide",
    "id": "c6075da4-1fda-77ce-326e-e5cd7ad51ea3",
    "x": 805,
    "y": 253,
    "width": 84,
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
    "type": "HoverConnection",
    "id": "d3d5e312-d870-e07f-8907-17804c22f893",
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
        "x": 512,
        "y": 182.5
      },
      {
        "x": 572.7082712576,
        "y": 182.5
      },
      {
        "x": 572.7082712576,
        "y": 256.5
      },
      {
        "x": 633.4165425152,
        "y": 256.5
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
      "node": "dabb66a2-3c6c-ae65-e332-4e67d2f71d0e",
      "port": "out1"
    },
    "target": {
      "node": "ceef2f14-360c-1e5d-13cf-eaf897b26944",
      "port": "array_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a2f78017-c3b9-941b-e6e6-7aa091176195",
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
        "x": 399.85,
        "y": 299
      },
      {
        "x": 516.6332712576,
        "y": 299
      },
      {
        "x": 516.6332712576,
        "y": 268.9184
      },
      {
        "x": 633.4165425152,
        "y": 268.9184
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
      "node": "233f52a9-d148-7f1d-8b14-a54808fe6e8d",
      "port": "out1"
    },
    "target": {
      "node": "ceef2f14-360c-1e5d-13cf-eaf897b26944",
      "port": "index_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "06542a42-5186-2ea4-5dc0-d593277914fe",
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
        "x": 692.9018395648,
        "y": 256.5
      },
      {
        "x": 748.8555039488,
        "y": 256.5
      },
      {
        "x": 748.8555039488,
        "y": 264.81287695360027
      },
      {
        "x": 804.8091683328,
        "y": 264.81287695360027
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
      "node": "ceef2f14-360c-1e5d-13cf-eaf897b26944",
      "port": "arrayElement_out"
    },
    "target": {
      "node": "c6075da4-1fda-77ce-326e-e5cd7ad51ea3",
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
