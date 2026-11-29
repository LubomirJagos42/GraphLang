/**
 *  @author LuboJ
 *  @description Demo: class with methods. Class "Calculator" (GraphLang.Shapes.Basic.Loop2.ClassDatatype) has member "count" and methods
 *  Add (Demo.Class.Add) and Multiply (Demo.Class.Multiply) placed inside it. Two GraphLang.Shapes.Basic.ClassCallMethod nodes call
 *  Add(5, 7) -> 12 and on chained class output Multiply(12, 5) -> 60, results are printed by HwRaspiZero.Console.output.
 *  Right click on ClassCallMethod node to choose another method of connected class.
 *  Expected output (C++ and Python):
 *      12
 *      60
 */
Demo.Class.CallMethod = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.Class.CallMethod',
init: function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:60, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        this.persistPorts=false;
    },
createShapeElement: function()
    {
        var shape = this._super();
        this.originalWidth = 60;
        this.originalHeight= 60;
        return shape;
    },
createSet: function()
    {
        this.canvas.paper.setStart();

        shape = this.canvas.paper.path('M0,0 L60,0 L60,60 L0,60');
        shape.attr({"stroke": "none", "stroke-width": 0, "fill": "none"});
        shape.data("name","BoundingBox");

        shape = this.canvas.paper.path('M0,0L60,0L60,60L0,60Z');
        shape.attr({"stroke": "#303030", "stroke-width": 1, "fill": "#FFFFFF", "opacity": 1});
        shape.data("name","Rectangle");

        shape = this.canvas.paper.path('M14,15L46,15L46,42L14,42Z');
        shape.attr({"stroke": "#303030", "stroke-width": 1, "fill": "#FFFFFF", "opacity": 1});
        shape.data("name","Rectangle");

        shape = this.canvas.paper.path('M14,15L46,15L46,21L14,21Z');
        shape.attr({"stroke": "#303030", "stroke-width": 1, "fill": "#2E5C9A", "opacity": 1});
        shape.data("name","Rectangle");

        shape = this.canvas.paper.path('M18,26L32,26');
        shape.attr({"stroke-linecap": "round", "stroke-linejoin": "round", "stroke": "#303030", "stroke-width": 2, "opacity": 1});
        shape.data("name","Line");

        shape = this.canvas.paper.path('M18,31L28,31');
        shape.attr({"stroke-linecap": "round", "stroke-linejoin": "round", "stroke": "#303030", "stroke-width": 2, "opacity": 1});
        shape.data("name","Line");

        shape = this.canvas.paper.path('M14,34L46,34');
        shape.attr({"stroke-linecap": "round", "stroke-linejoin": "round", "stroke": "#303030", "stroke-width": 1, "opacity": 1});
        shape.data("name","Line");

        shape = this.canvas.paper.text(0,0,'f()');
        shape.attr({"x": 30, "y": 38, "text-anchor": "middle", "text": "f()", "font-size": 7, "stroke": "none", "fill": "#2E5C9A", "font-weight": "bold", "stroke-width": 0, "opacity": 1});
        shape.data("name","Label");

        shape = this.canvas.paper.text(0,0,'Demo');
        shape.attr({"x": 30, "y": 9, "text-anchor": "middle", "text": "Demo", "font-size": 10, "stroke": "none", "fill": "#080808", "font-weight": "normal", "stroke-width": 0, "opacity": 1});
        shape.data("name","Label");

        shape = this.canvas.paper.text(0,0,'Class');
        shape.attr({"x": 30, "y": 51, "text-anchor": "middle", "text": "Class", "font-size": 12, "stroke": "none", "fill": "#080808", "font-weight": "bold", "stroke-width": 0, "opacity": 1});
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
    "type": "GraphLang.Shapes.Basic.Loop2.ClassDatatype",
    "id": "d54515b0-209f-3539-4562-d11ecafe9b5e",
    "x": 40,
    "y": 40,
    "width": 300,
    "height": 170,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isTerminal": false,
      "isStruct": true,
      "isCluster": true,
      "datatype": "classDatatype_d54515b0209f35394562d11ecafe9b5e_Calculator",
      "isDatatypeSameAsNodeLabel": false,
      "isClass": true,
      "nodeLabel": "Calculator",
      "wasTranslatedToPythonCode": false
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_ClassDatatype",
    "bgColor": "#F0F0F0",
    "color": "#2E5C9A",
    "stroke": 2,
    "radius": 0,
    "dasharray": "",
    "labels": [
      {
        "type": "GraphLang.Shapes.Basic.Label",
        "id": "bcd73732-dda9-5018-f9d4-ef8fdd530991",
        "x": 117.486328125,
        "y": 172,
        "width": 59.896484375,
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
        "text": "Calculator",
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
    "type": "Demo.Class.Multiply",
    "id": "19f15230-64aa-9881-c033-f0713f1f252d",
    "x": 120,
    "y": 130,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "Demo_Class_Multiply",
    "composite": "d54515b0-209f-3539-4562-d11ecafe9b5e",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "Demo.Class.Add",
    "id": "d7f3be1d-abfa-1514-ae74-ab99ef5c065a",
    "x": 120,
    "y": 60,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "Demo_Class_Add",
    "composite": "d54515b0-209f-3539-4562-d11ecafe9b5e",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "ebf12242-780a-dd9a-6912-667a30dfd654",
    "x": 60,
    "y": 70,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false,
      "nodeLabel": "count",
      "executionOrder": -1,
      "clusterItemIndex": "1"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "d54515b0-209f-3539-4562-d11ecafe9b5e",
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
    "id": "45b73abd-75aa-01da-c326-dece9485f7bb",
    "x": 300,
    "y": 260,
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
    "text": "5",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "3fb167a8-6e9e-8eb3-b3eb-ce5423ee6902",
    "x": 300,
    "y": 320,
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
    "type": "GraphLang.Shapes.Basic.ClassCallMethod",
    "id": "7640f327-553b-ced2-478d-1274e0b48c65",
    "x": 420,
    "y": 60,
    "width": 69.330078125,
    "height": 66,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isClassCall": true,
      "classMethod": {
        "name": "Add",
        "inputs": [
          {
            "name": "a",
            "datatype": "int"
          },
          {
            "name": "b",
            "datatype": "int"
          }
        ],
        "outputs": [
          {
            "name": "sum",
            "datatype": "int"
          }
        ]
      }
    },
    "cssClass": "GraphLang_Shapes_Basic_ClassCallMethod",
    "bgColor": "#DFE6F2",
    "color": "#2E5C9A",
    "stroke": 1,
    "radius": 3,
    "dasharray": null
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "069651dd-f892-5d30-d1f0-160de7c46012",
    "x": 640,
    "y": 200,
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
    "type": "GraphLang.Shapes.Basic.ClassCallMethod",
    "id": "b72885a5-aa57-fd0b-74a5-27fe600161f5",
    "x": 420,
    "y": 380,
    "width": 102.345703125,
    "height": 66,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isClassCall": true,
      "classMethod": {
        "name": "Multiply",
        "inputs": [
          {
            "name": "a",
            "datatype": "int"
          },
          {
            "name": "b",
            "datatype": "int"
          }
        ],
        "outputs": [
          {
            "name": "product",
            "datatype": "int"
          }
        ]
      }
    },
    "cssClass": "GraphLang_Shapes_Basic_ClassCallMethod",
    "bgColor": "#DFE6F2",
    "color": "#2E5C9A",
    "stroke": 1,
    "radius": 3,
    "dasharray": null
  },
  {
    "type": "HwRaspiZero.Console.output",
    "id": "1538c7b2-db36-4b4c-aeb6-735d54d1167e",
    "x": 640,
    "y": 400,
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
    "id": "ecb6693a-53f8-0712-18db-93817ffd58db",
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
        "x": 317.85,
        "y": 272
      },
      {
        "x": 368.925,
        "y": 272
      },
      {
        "x": 368.925,
        "y": 435
      },
      {
        "x": 420,
        "y": 435
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "45b73abd-75aa-01da-c326-dece9485f7bb",
      "port": "out1"
    },
    "target": {
      "node": "b72885a5-aa57-fd0b-74a5-27fe600161f5",
      "port": "methodIn_b"
    }
  },
  {
    "type": "HoverConnection",
    "id": "18d0833c-3724-13ff-e077-1cf903bdf913",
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
        "x": 317.85,
        "y": 272
      },
      {
        "x": 368.925,
        "y": 272
      },
      {
        "x": 368.925,
        "y": 93
      },
      {
        "x": 420,
        "y": 93
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "45b73abd-75aa-01da-c326-dece9485f7bb",
      "port": "out1"
    },
    "target": {
      "node": "7640f327-553b-ced2-478d-1274e0b48c65",
      "port": "methodIn_a"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2330d571-6404-8eaa-140e-172f1a509ba1",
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
        "x": 317.85,
        "y": 332
      },
      {
        "x": 368.925,
        "y": 332
      },
      {
        "x": 368.925,
        "y": 115
      },
      {
        "x": 420,
        "y": 115
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3fb167a8-6e9e-8eb3-b3eb-ce5423ee6902",
      "port": "out1"
    },
    "target": {
      "node": "7640f327-553b-ced2-478d-1274e0b48c65",
      "port": "methodIn_b"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d507d941-5611-2430-5c60-588c06405926",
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
        "x": 340,
        "y": 125
      },
      {
        "x": 380,
        "y": 125
      },
      {
        "x": 380,
        "y": 71
      },
      {
        "x": 420,
        "y": 71
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d54515b0-209f-3539-4562-d11ecafe9b5e",
      "port": "clusterOutput"
    },
    "target": {
      "node": "7640f327-553b-ced2-478d-1274e0b48c65",
      "port": "classInput"
    }
  },
  {
    "type": "HoverConnection",
    "id": "b89def79-c0f5-7633-1d2b-b34c299b297d",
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
        "x": 489.330078125,
        "y": 71
      },
      {
        "x": 509.330078125,
        "y": 71
      },
      {
        "x": 509.330078125,
        "y": 231
      },
      {
        "x": 400,
        "y": 231
      },
      {
        "x": 400,
        "y": 391
      },
      {
        "x": 420,
        "y": 391
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7640f327-553b-ced2-478d-1274e0b48c65",
      "port": "classOutput"
    },
    "target": {
      "node": "b72885a5-aa57-fd0b-74a5-27fe600161f5",
      "port": "classInput"
    }
  },
  {
    "type": "HoverConnection",
    "id": "70ef6798-d822-83e6-321b-61c48491c0c9",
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
        "x": 489.330078125,
        "y": 93
      },
      {
        "x": 564.4150390625,
        "y": 93
      },
      {
        "x": 564.4150390625,
        "y": 227
      },
      {
        "x": 639.5,
        "y": 227
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7640f327-553b-ced2-478d-1274e0b48c65",
      "port": "methodOut_sum"
    },
    "target": {
      "node": "069651dd-f892-5d30-d1f0-160de7c46012",
      "port": "Port"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c9e9a79a-8c23-7d72-70f7-2791b582267d",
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
        "x": 489.330078125,
        "y": 93
      },
      {
        "x": 509.330078125,
        "y": 93
      },
      {
        "x": 509.330078125,
        "y": 253
      },
      {
        "x": 400,
        "y": 253
      },
      {
        "x": 400,
        "y": 413
      },
      {
        "x": 420,
        "y": 413
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7640f327-553b-ced2-478d-1274e0b48c65",
      "port": "methodOut_sum"
    },
    "target": {
      "node": "b72885a5-aa57-fd0b-74a5-27fe600161f5",
      "port": "methodIn_a"
    }
  },
  {
    "type": "HoverConnection",
    "id": "d6d8a34b-f464-0ee1-af8c-b598a16f5e9a",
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
        "x": 522.345703125,
        "y": 413
      },
      {
        "x": 580.9228515625,
        "y": 413
      },
      {
        "x": 580.9228515625,
        "y": 427
      },
      {
        "x": 639.5,
        "y": 427
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b72885a5-aa57-fd0b-74a5-27fe600161f5",
      "port": "methodOut_product"
    },
    "target": {
      "node": "1538c7b2-db36-4b4c-aeb6-735d54d1167e",
      "port": "Port"
    }
  }
],
});
