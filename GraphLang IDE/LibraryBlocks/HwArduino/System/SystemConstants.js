HwArduino.SystemConstants = GraphLang.UserDefinedNode.extend({
NAME: "HwArduino.SystemConstants",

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
        shape = this.canvas.paper.path('M12,16L48,16L48,42L12,42Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Line
        shape = this.canvas.paper.path('M12,25L48,25');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M12,33.5L48,33.5');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Rectangle
        shape = this.canvas.paper.path('M36,17.5L41,24L31,24Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#E03C31","opacity":1});
        shape.data("name","Rectangle");

        // Line
        shape = this.canvas.paper.path('M18,21L28,21');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M18,29L40,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M18,38L34,38');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'Arduino');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Arduino","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'error');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"error","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.ClusterDatatypeNode2",
    "id": "a69cb9cb-aeb7-f240-cb0e-a4ad59661926",
    "x": 103,
    "y": 92,
    "width": 111.34955978393555,
    "height": 151.6397352218628,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isTerminal": false,
      "isStruct": true,
      "isCluster": true,
      "datatype": "clusterDatatype_a69cb9cbaeb7f240cb0ea4ad59661926_errorDatatype",
      "isDatatypeSameAsNodeLabel": true,
      "nodeLabel": "errorDatatype"
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_ClusterDatatypeNode2",
    "bgColor": "#F0F0F0",
    "color": "#AA4A4C",
    "stroke": 2,
    "radius": 0,
    "dasharray": "",
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.Label",
        "id": "8f45a84e-be38-732e-f4d0-486c1b61f0d5",
        "x": 13.829076766967773,
        "y": 153.6397352218628,
        "width": 66.56640625,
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
        "text": "errorDatatype",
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
    "id": "3baf2f23-079a-0ead-f262-edfc773b0b91",
    "x": 171,
    "y": 147,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false,
      "clusterItemIndex": "2",
      "nodeLabel": "code"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "a69cb9cb-aeb7-f240-cb0e-a4ad59661926",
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
    "id": "0a585ae2-5d04-587e-605c-4337e8b3e6ac",
    "x": 173,
    "y": 220,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "String",
      "isTerminal": false,
      "clusterItemIndex": "3",
      "nodeLabel": "message"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "a69cb9cb-aeb7-f240-cb0e-a4ad59661926",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "String",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "6b60f43c-386b-ad99-890e-9718fc1f6622",
    "x": 103,
    "y": 92,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "bool",
      "isTerminal": false,
      "clusterItemIndex": "1",
      "nodeLabel": "status"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "a69cb9cb-aeb7-f240-cb0e-a4ad59661926",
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

symbolPicture: "data:image/png;base64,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YyooKABjNp+Ya78ZGRno37+/Xx8D/jFjxoCxGc/nfv75Z9x4443YsmWLkuGGgwe6qpAEF+0JRgffeeedSEmpmkpFRQWKi4vBxxZP0Xm4afuxrKwMrVu3touu3a+99lpceumlfn087T/55JPBR+8FF1wA5yZg3LhxyMvL88uanqnyiuazLCwsxMSJE8PO4tZbb8XQoUPDykTa2KxZM7z66qvgaX04HTwy4QFuOBnT2owgmGVZuOeee9RJep8+fdR7QNtR3Prz3+yaMmWKCsjterfvXLEWLFiAmTNnqldW9orKGO36669XtvHxzZ2i22N7WZ8RBLMBPuuss8AYaPv27eqknTtJnjldd911CHQs4za+g6QM7yzbepz38vJyvy7mnW2Bee4O+bhctGiRiv+om7bwDQJtC5RnmTopx8Q860xKRhHMJMeYMhchmCme9Og86kgwj1ovZnkeASGY512kt4FCML3953nrhWCed5HeBgrB9Paf560XgnneRXob6ArBeEgpqYt66e41HKKxxw1qu0IwNwwRHWYiEBXBVq9ebUkyH4NoqB8VwaIZWPomBwJCsOTwc8JmKQRLGPTJMbAQLDn8nLBZCsEihV761QkBIVidYBKhSBH4PwAAAP//MH4MHwAAAAZJREFUAwDM+AjUeEmEfQAAAABJRU5ErkJggg==",

});
