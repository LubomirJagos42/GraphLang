/**
 *  @author LuboJ
 *  @description Class method demo: product = a * b (int).
 *  This node is used as METHOD of class in demo Demo.Class.CallMethod (GraphLang.Shapes.Basic.Loop2.ClassDatatype), user defined node
 *  with schematic placed inside class is translated as class method, it can be called by GraphLang.Shapes.Basic.ClassCallMethod.
 *  Can be also used standalone as normal subnode (function).
 */
Demo.Class.Multiply = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.Class.Multiply',
init: function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;

        // a
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333333333336));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("a");
        port.setMaxFanOut(20);
        port.userData = {};
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;

        // b
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.33333333333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("b");
        port.setMaxFanOut(20);
        port.userData = {};
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;

        // product
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 53.333333333333336));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("product");
        port.setMaxFanOut(20);
        port.userData = {};
        port.userData.datatype = "int";

        this.persistPorts=false;
    },
createShapeElement: function()
    {
        var shape = this._super();
        this.originalWidth = 100;
        this.originalHeight= 60;
        return shape;
    },
createSet: function()
    {
        this.canvas.paper.setStart();

        shape = this.canvas.paper.path('M0,0 L100,0 L100,60 L0,60');
        shape.attr({"stroke": "none", "stroke-width": 0, "fill": "none"});
        shape.data("name","BoundingBox");

        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke": "#303030", "stroke-width": 1, "fill": "#FFFFFF", "opacity": 1});
        shape.data("name","Rectangle");

        shape = this.canvas.paper.path('M0,20L20,20');
        shape.attr({"stroke-linecap": "round", "stroke-linejoin": "round", "stroke": "#303030", "stroke-width": 1, "opacity": 1});
        shape.data("name","Line");

        shape = this.canvas.paper.path('M0,44L20,44');
        shape.attr({"stroke-linecap": "round", "stroke-linejoin": "round", "stroke": "#303030", "stroke-width": 1, "opacity": 1});
        shape.data("name","Line");

        shape = this.canvas.paper.path('M80,32L100,32');
        shape.attr({"stroke-linecap": "round", "stroke-linejoin": "round", "stroke": "#303030", "stroke-width": 1, "opacity": 1});
        shape.data("name","Line");

        shape = this.canvas.paper.ellipse();
        shape.attr({"rx": 11, "ry": 11, "cx": 50, "cy": 29, "stroke": "#303030", "stroke-width": 2, "fill": "#FFFFFF", "opacity": 1});
        shape.data("name","Circle");

        shape = this.canvas.paper.path('M45,24L55,34');
        shape.attr({"stroke-linecap": "round", "stroke-linejoin": "round", "stroke": "#303030", "stroke-width": 2, "opacity": 1});
        shape.data("name","Line");

        shape = this.canvas.paper.path('M55,24L45,34');
        shape.attr({"stroke-linecap": "round", "stroke-linejoin": "round", "stroke": "#303030", "stroke-width": 2, "opacity": 1});
        shape.data("name","Line");

        shape = this.canvas.paper.text(0,0,'Class');
        shape.attr({"x": 50, "y": 9, "text-anchor": "middle", "text": "Class", "font-size": 10, "stroke": "none", "fill": "#080808", "font-weight": "normal", "stroke-width": 0, "opacity": 1});
        shape.data("name","Label");

        shape = this.canvas.paper.text(0,0,'Multiply');
        shape.attr({"x": 50, "y": 51, "text-anchor": "middle", "text": "Multiply", "font-size": 12, "stroke": "none", "fill": "#080808", "font-weight": "bold", "stroke-width": 0, "opacity": 1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },
applyAlpha: function()
    {
    },
layerGet: function(name, attributes)
    {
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
layerAttr: function(name, attributes)
    {
        if(this.svgNodes===null) return;

        this.svgNodes.forEach(function(shape){
            if(shape.data("name")===name){
                shape.attr(attributes);
            }
        });
    },
layerShow: function(name, flag, duration)
    {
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
getParameterSettings: function()
    {
        return [];
    },
addPort: function(port, locator)
    {
        this._super(port, locator);
        return port;
    },
getPersistentAttributes: function()
    {
        var memento = this._super();

        // add all decorations to the memento
        //
        memento.labels = [];
        this.children.each(function(i,e){
            var labelJSON = e.figure.getPersistentAttributes();
            labelJSON.locator=e.locator.NAME;
            memento.labels.push(labelJSON);
        });

        return memento;
    },
setPersistentAttributes: function(memento)
    {
        var w = this.getWidth(), h = this.getHeight();     //keep symbol size defined in init()
        this._super(memento);
        this.setDimension(w, h);

        // remove all decorations created in the constructor of this element
        //
        this.resetChildren();

        // and add all children of the JSON document.
        //
        $.each(memento.labels, $.proxy(function(i,json){
            // create the figure stored in the JSON
            var figure =  eval("new "+json.type+"()");

            // apply all attributes
            figure.attr(json);

            // instantiate the locator
            var locator =  eval("new "+json.locator+"()");

            // add the new figure as child to this figure
            this.add(figure, locator);
        },this));
    },
symbolPicture: "",
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "84b12380-b6ce-47d5-7b08-e15a96552121",
    "x": 40,
    "y": 40,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": true,
      "nodeLabel": "a"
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
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "54f4dbc6-99a6-2692-dcfc-2f5797b04350",
    "x": 40,
    "y": 140,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": true,
      "nodeLabel": "b"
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
    "type": "GraphLang.Math.Basic.Multiply",
    "id": "68c6c2a2-532e-6815-5061-eff1a0d6d6b3",
    "x": 160,
    "y": 70,
    "width": 80,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "GraphLang_Math_Basic_Multiply",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.TerminalOutput",
    "id": "d07f332e-20e2-e1de-0bf3-ffb84b479e0b",
    "x": 340,
    "y": 90,
    "width": 79.59375,
    "height": 25,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "isTerminal": true,
      "datatype": "int"
    },
    "cssClass": "GraphLang_Shapes_Basic_TerminalOutput",
    "bgColor": "#626262",
    "color": "#FF0000",
    "stroke": 3,
    "radius": 0,
    "dasharray": "-",
    "text": "product",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HoverConnection",
    "id": "09c43c04-f0a9-22cd-2af1-9d05db221947",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 57.85,
        "y": 152
      },
      {
        "x": 108.925,
        "y": 152
      },
      {
        "x": 108.925,
        "y": 116.0000002
      },
      {
        "x": 160,
        "y": 116.0000002
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "54f4dbc6-99a6-2692-dcfc-2f5797b04350",
      "port": "out1"
    },
    "target": {
      "node": "68c6c2a2-532e-6815-5061-eff1a0d6d6b3",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b6f2e465-10a2-9881-d67d-9b5e47a4d0f7",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 57.85,
        "y": 52
      },
      {
        "x": 108.925,
        "y": 52
      },
      {
        "x": 108.925,
        "y": 83.9999998
      },
      {
        "x": 160,
        "y": 83.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "84b12380-b6ce-47d5-7b08-e15a96552121",
      "port": "out1"
    },
    "target": {
      "node": "68c6c2a2-532e-6815-5061-eff1a0d6d6b3",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f761c315-7a33-05e2-f945-843377eac3b6",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 240,
        "y": 100
      },
      {
        "x": 290,
        "y": 100
      },
      {
        "x": 290,
        "y": 104
      },
      {
        "x": 340,
        "y": 104
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "68c6c2a2-532e-6815-5061-eff1a0d6d6b3",
      "port": "out1"
    },
    "target": {
      "node": "d07f332e-20e2-e1de-0bf3-ffb84b479e0b",
      "port": "out1"
    }
  }
],
});
