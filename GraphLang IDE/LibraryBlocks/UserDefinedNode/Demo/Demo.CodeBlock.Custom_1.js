Demo.CodeBlock.Custom_1 = GraphLang.UserDefinedNode.extend({

    NAME: 'Demo.CodeBlock.Custom_1',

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
        shape = this.canvas.paper.text(0,0,'{ py }');
        shape.attr({"x":30,"y":29,"text-anchor":"middle","text":"{ py }","font-size":14,"stroke":"none","fill":"#3572A5","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'Demo');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Demo","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'code');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"code","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
},

jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.UserFunctionMultilineCodeBlock",
    "id": "code_block_generate",
    "x": 40,
    "y": 40,
    "width": 520,
    "height": 118,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Shapes_Basic_UserFunctionMultilineCodeBlock",
    "bgColor": "#FFFFFF",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "import math\n\n# generate one period of sine wave\nsample_count = 16\nsamples = [math.sin(2.0 * math.pi * i / sample_count) for i in range(sample_count)]\nprint(\"generated\", len(samples), \"samples\")",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.MultilineInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.UserFunctionMultilineCodeBlock",
    "id": "code_block_rms",
    "x": 120,
    "y": 230,
    "width": 380,
    "height": 166,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Shapes_Basic_UserFunctionMultilineCodeBlock",
    "bgColor": "#FFFFFF",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "def rms(values):\n    if len(values) == 0:\n        return 0.0\n    return math.sqrt(sum(v * v for v in values) / len(values))\n\nsignal_rms = rms(samples)\nif signal_rms > 0.5:\n    print(\"RMS above 0.5:\", round(signal_rms, 4))\nelse:\n    print(\"RMS below 0.5:\", round(signal_rms, 4))",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.MultilineInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.UserFunctionMultilineCodeBlock",
    "id": "code_block_stats",
    "x": 200,
    "y": 470,
    "width": 600,
    "height": 102,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Shapes_Basic_UserFunctionMultilineCodeBlock",
    "bgColor": "#FFFFFF",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "peak = max(abs(v) for v in samples)\ncrest_factor = peak / signal_rms if signal_rms != 0 else 0.0\nfor name, value in ((\"peak\", peak), (\"rms\", signal_rms), (\"crest factor\", crest_factor)):\n    print(f\"{name:>12}: {value:.4f}\")\nout1 = crest_factor",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.MultilineInplaceEditor"
  },
  {
    "type": "HoverConnection",
    "id": "conn_code_block_generate_errorOut_to_code_block_rms_errorIn",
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
      "node": "code_block_generate",
      "port": "errorOut"
    },
    "target": {
      "node": "code_block_rms",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_code_block_rms_errorOut_to_code_block_stats_errorIn",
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
      "node": "code_block_rms",
      "port": "errorOut"
    },
    "target": {
      "node": "code_block_stats",
      "port": "errorIn"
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
