/**
 *  @author LuboJ
 *  @description Demo: backend publishes FlatBuffers encoded cluster for a separate GUI over ZeroMQ (PUB socket bound to tcp://*:5557).
 *  Cluster SensorData {id: int, temperature: double, name: std::string, samples: vector<double>} is defined on top canvas,
 *  inside WhileLayer every second: Math.Double.Random(0,100) -> BundleByName(temperature) -> FlatBuffers encode -> ZeroMQ Message -> send.
 *  Schema SensorData.fbs (next to this file) is generated from cluster datatype, server runs flatc during compile (C++ and Python).
 *  GUI side: Demo.ZeroMQ.Publisher_FlatBuffers_SensorData.gui.py (PySide6 window, SUB socket, decodes frames by SensorData_generated.py,
 *  shows values and temperature trend), console test: --no-gui --count 3.
 */
Demo.ZeroMQ.Publisher_FlatBuffers_SensorData = GraphLang.UserDefinedNode.extend({
NAME: 'Demo.ZeroMQ.Publisher_FlatBuffers_SensorData',
init: function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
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

        // BoundingBox
        shape = this.canvas.paper.path("M0,0 L100,0 L100,60 L0,60");
        shape.attr({"stroke":"none","stroke-width":0,"fill":"none"});
        shape.data("name","BoundingBox");

        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":4,"ry":4,"cx":36,"cy":29,"stroke":"#303030","stroke-width":2,"fill":"#F3DE22","opacity":1});
        shape.data("name","Circle");

        // Line
        shape = this.canvas.paper.path('M42,29L60,19');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M42,29L64,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M42,29L60,39');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Line
        shape = this.canvas.paper.path('M60,25L64,29L60,33');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");

        // Label
        shape = this.canvas.paper.text(0,0,'Demo');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Demo","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        // Label
        shape = this.canvas.paper.text(0,0,'sensor');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"sensor","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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
        this._super(memento);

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
    "type": "GraphLang.Shapes.Basic.Loop2.ClusterDatatypeNode2",
    "id": "5d1b96c3-26d1-812c-b9e7-4d072a42fe34",
    "x": 230,
    "y": 430,
    "width": 200,
    "height": 280,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isTerminal": false,
      "isStruct": true,
      "isCluster": true,
      "datatype": "clusterDatatype_5d1b96c326d1812cb9e74d072a42fe34_SensorData",
      "isDatatypeSameAsNodeLabel": false,
      "nodeLabel": "SensorData",
      "wasTranslatedToPythonCode": false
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
        "id": "74a5b9af-0557-39eb-e843-0121d58b3b7d",
        "x": 63.15234375,
        "y": 282,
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
        "text": "SensorData",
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
    "type": "GraphLang.Shapes.Basic.ArrayNode",
    "id": "cbd84239-3088-9c28-0711-3a8f70376c5b",
    "x": 255,
    "y": 595,
    "width": 36,
    "height": 62,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "isTerminal": false,
      "nodeLabel": "samples",
      "datatype": "double*",
      "executionOrder": -1,
      "clusterItemIndex": "4"
    },
    "cssClass": "GraphLang_Shapes_Basic_ArrayNode",
    "composite": "5d1b96c3-26d1-812c-b9e7-4d072a42fe34",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "fcbf6bb2-ed98-2393-a37d-4d0d79bb1f27",
        "x": 0,
        "y": 62,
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
        "id": "cddb7bb3-d05b-b4c4-2941-e435e7767bbe",
        "x": 10,
        "y": 10,
        "width": 24.267775535583496,
        "height": 23.300084114074707,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "double"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "10",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "draw2d.shape.basic.Label",
        "id": "ce6bf36d-9ca5-b2dc-d5ff-e0dbcd366ab0",
        "x": 10,
        "y": 31,
        "width": 26.167787551879883,
        "height": 23.300084114074707,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "datatype": "double"
        },
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "#FFFFFF",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "20",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#000000",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor"
      },
      {
        "type": "GraphLang.Shapes.Basic.Label",
        "id": "0301a4c7-b676-9077-3ed6-ee028f9d61cb",
        "x": -9.34375,
        "y": -26,
        "width": 47.25,
        "height": 21,
        "alpha": 1,
        "angle": 0,
        "userData": {},
        "cssClass": "GraphLang_Shapes_Basic_Label",
        "ports": [],
        "bgColor": "#000000",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "samples",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor",
        "locator": "draw2d.layout.locator.TopLocator"
      },
      {
        "type": "GraphLang.Shapes.Basic.Label",
        "id": "089c86f8-e2bf-4979-3e94-9ca67ec4b6c3",
        "x": -24.500060081481934,
        "y": 19.349957942962646,
        "width": 17.600048065185547,
        "height": 21.40007209777832,
        "alpha": 1,
        "angle": 0,
        "userData": {},
        "cssClass": "GraphLang_Shapes_Basic_Label",
        "ports": [],
        "bgColor": "#000000",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "4",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#FFFFFF",
        "fontFamily": null,
        "editor": "draw2d.ui.LabelInplaceEditor",
        "locator": "draw2d.layout.locator.LeftLocator"
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "761a8192-c4c6-397b-b673-dcb75dd82703",
    "x": 255,
    "y": 550,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "std::string",
      "isTerminal": false,
      "nodeLabel": "name",
      "executionOrder": -1,
      "clusterItemIndex": "3"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "5d1b96c3-26d1-812c-b9e7-4d072a42fe34",
    "bgColor": "#636363",
    "color": "#636363",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "GraphLang sensor",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "1d82c95a-ffd4-bab5-c7c3-d7afd7975550",
    "x": 255,
    "y": 505,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "double",
      "isTerminal": false,
      "nodeLabel": "temperature",
      "executionOrder": -1,
      "clusterItemIndex": "2"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "5d1b96c3-26d1-812c-b9e7-4d072a42fe34",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "0",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "aed3f649-272a-eded-5079-0146fb45f0c5",
    "x": 255,
    "y": 460,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false,
      "nodeLabel": "id",
      "executionOrder": -1,
      "clusterItemIndex": "1"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "5d1b96c3-26d1-812c-b9e7-4d072a42fe34",
    "bgColor": "#0000FF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "x": 647,
    "y": 76,
    "width": 820,
    "height": 330,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isLoop": true,
      "wasTranslatedToPythonCode": false
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_WhileLayer",
    "ports": [],
    "bgColor": "#F0F0F0",
    "color": "#333333",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "5b1d7c2e-6a41-4f0e-9c3a-2e8f1a7d9b40",
        "x": 375.986328125,
        "y": -26,
        "width": 58.689453125,
        "height": 21,
        "alpha": 1,
        "angle": 0,
        "userData": {},
        "cssClass": "draw2d_shape_basic_Label",
        "ports": [],
        "bgColor": "none",
        "color": "#1B1B1B",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "text": "WhileLoop",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#080808",
        "fontFamily": null,
        "locator": "draw2d.layout.locator.TopLocator"
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2",
        "x": -15,
        "y": 203.39108910891088,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "executionOrder": -1
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "errorDatatype",
              "value": 0,
              "status": 0,
              "executionOrder": -1
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "errorDatatype",
              "value": 0,
              "status": 0,
              "executionOrder": -1
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#636363",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.LeftRelPortLocator",
        "locatorX": 15,
        "locatorY": 61.633663366336634
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "40df04f5-c487-e0ab-b31e-785c7468aa30",
        "x": -15,
        "y": 98.49999999999999,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "executionOrder": -1
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "zmq::socket_t*",
              "value": 0,
              "status": 0,
              "executionOrder": -1
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "zmq::socket_t*",
              "value": 0,
              "status": 0,
              "executionOrder": -1
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#636363",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.LeftRelPortLocator",
        "locatorX": 15,
        "locatorY": 29.848484848484848
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "55f8abf4-180f-769d-c66b-92e3cf895976",
        "x": 0,
        "y": 322.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": -90,
        "userData": {
          "isTunnel": true,
          "executionOrder": -1
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "55f8abf4-180f-769d-c66b-92e3cf895976-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "clusterDatatype_5d1b96c326d1812cb9e74d072a42fe34_SensorData",
              "value": 0,
              "status": 0,
              "executionOrder": -1
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "55f8abf4-180f-769d-c66b-92e3cf895976-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "55f8abf4-180f-769d-c66b-92e3cf895976-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "clusterDatatype_5d1b96c326d1812cb9e74d072a42fe34_SensorData",
              "value": 0,
              "status": 0,
              "executionOrder": -1
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "55f8abf4-180f-769d-c66b-92e3cf895976-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#7D1A4C",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.BottomRelPortLocator",
        "locatorX": 0,
        "locatorY": 7.5
      }
    ]
  },
  {
    "type": "GraphLang.ZeroMQ.send",
    "id": "4a526c46-c42c-450b-8317-efb52aa432c9",
    "x": 1240,
    "y": 150,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ZeroMQ_send",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.ZeroMQ.Message",
    "id": "b68e90e2-04b5-b73d-66d2-d916f76627dc",
    "x": 1130,
    "y": 150,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ZeroMQ_Message",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.FlatBuffers.Serialize",
    "id": "3afb53a8-e64d-2358-4cce-72f3151f167a",
    "x": 1020,
    "y": 150,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "fbSchemaName": "",
      "executionOrder": -1
    },
    "cssClass": "GraphLang_FlatBuffers_Serialize",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.BundleByName",
    "id": "c1f71bf8-5602-fe27-534e-399937e8b7f4",
    "x": 910,
    "y": 160,
    "width": 94.025390625,
    "height": 50,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false
    },
    "cssClass": "GraphLang_Shapes_Basic_BundleByName",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "#DBDDDE",
    "color": "#D7D7D7",
    "stroke": 1,
    "radius": 3,
    "dasharray": null,
    "bundleItems": [
      {
        "name": "temperature",
        "inputPortName": "input_210"
      }
    ]
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "9d81ac06-c8c7-ff8b-ba9d-08c50b5a9a31",
    "x": 1340,
    "y": 226,
    "width": 49.369140625,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1000000",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwRaspiZero.Time.waitUntilNextMs",
    "id": "8abc3c12-4066-5177-97e5-7f7c90feb9e1",
    "x": 1340,
    "y": 266,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwRaspiZero_Time_waitUntilNextMs",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "3fda1024-1bd8-57f1-3cf8-9ea32a221a48",
    "x": 856,
    "y": 363,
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
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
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
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "4c94e35d-4479-8a64-efd1-1eacf589ae1a",
    "x": 707,
    "y": 116,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "double",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "0",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "ee4a6132-17d5-8185-100b-d0b696752241",
    "x": 707,
    "y": 156,
    "width": 27.123046875,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "double",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "#FFFFFF",
    "color": "#AA2200",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "100",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Math.Double.Random",
    "id": "94eac07c-c6cb-4149-c18e-7f79a90b34c2",
    "x": 767,
    "y": 106,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Math_Double_Random",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.ZeroMQ.Context",
    "id": "7b0e9167-958c-f4ed-4ce6-e3ef79d5bb44",
    "x": 236,
    "y": 148,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ZeroMQ_Context",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "e893d7e6-65be-1b3f-e95e-bffb7e0bdc0c",
    "x": 209,
    "y": 137,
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
    "text": "1",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.ZeroMQ.bind",
    "id": "76ec041c-04ab-d752-d3cc-65d372e1f1bc",
    "x": 434,
    "y": 322,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ZeroMQ_bind",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "167059a8-2f73-1b3f-67a7-684135398aca",
    "x": 243,
    "y": 325,
    "width": 97.60546875,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "string",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "tcp://*:5557",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.ZeroMQ.Socket",
    "id": "c257bc92-49dd-097b-5db1-323e2dac4e48",
    "x": 421,
    "y": 151,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "GraphLang_ZeroMQ_Socket",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HoverConnection",
    "id": "24dcd0c6-6b0d-568f-d054-cef89635a885",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "55f8abf4-180f-769d-c66b-92e3cf895976",
      "targetPortName": "55f8abf4-180f-769d-c66b-92e3cf895976-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#7D1A4C",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 430,
        "y": 570
      },
      {
        "x": 662,
        "y": 570
      },
      {
        "x": 662,
        "y": 421
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "5d1b96c3-26d1-812c-b9e7-4d072a42fe34",
      "port": "clusterOutput"
    },
    "target": {
      "node": "89ac5494-e389-7572-917c-cb0b86e60a4b",
      "port": "55f8abf4-180f-769d-c66b-92e3cf895976-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "a274676e-2d79-9115-630c-5cc6c4b87536",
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
        "x": 1340,
        "y": 193.9999998
      },
      {
        "x": 1350,
        "y": 193.9999998
      },
      {
        "x": 1350,
        "y": 219
      },
      {
        "x": 1320,
        "y": 219
      },
      {
        "x": 1320,
        "y": 310
      },
      {
        "x": 1340,
        "y": 309.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "4a526c46-c42c-450b-8317-efb52aa432c9",
      "port": "error_out"
    },
    "target": {
      "node": "8abc3c12-4066-5177-97e5-7f7c90feb9e1",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8b8a99b9-304a-afc3-f71a-b05bda66f647",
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
        "x": 1120,
        "y": 180
      },
      {
        "x": 1125,
        "y": 180
      },
      {
        "x": 1125,
        "y": 169.9999998
      },
      {
        "x": 1130,
        "y": 169.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3afb53a8-e64d-2358-4cce-72f3151f167a",
      "port": "buffer_out"
    },
    "target": {
      "node": "b68e90e2-04b5-b73d-66d2-d916f76627dc",
      "port": "message_str"
    }
  },
  {
    "type": "HoverConnection",
    "id": "4bf76d57-3577-cec1-2010-a9baa90ef409",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#AA2200",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 865,
        "y": 136
      },
      {
        "x": 900,
        "y": 136
      },
      {
        "x": 900,
        "y": 171
      },
      {
        "x": 910,
        "y": 171
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "94eac07c-c6cb-4149-c18e-7f79a90b34c2",
      "port": "out1"
    },
    "target": {
      "node": "c1f71bf8-5602-fe27-534e-399937e8b7f4",
      "port": "input_210"
    }
  },
  {
    "type": "HoverConnection",
    "id": "18b48498-a2b6-e568-87fb-cce40899d360",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "dasharray": "-",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 226.521875,
        "y": 149
      },
      {
        "x": 231.2609375,
        "y": 149
      },
      {
        "x": 231.2609375,
        "y": 167.9999998
      },
      {
        "x": 236,
        "y": 167.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e893d7e6-65be-1b3f-e95e-bffb7e0bdc0c",
      "port": "out1"
    },
    "target": {
      "node": "7b0e9167-958c-f4ed-4ce6-e3ef79d5bb44",
      "port": "context_number"
    }
  },
  {
    "type": "HoverConnection",
    "id": "30a963fd-7fad-2701-89d7-4416a186f9f2",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 521,
        "y": 194.9999998
      },
      {
        "x": 540,
        "y": 195
      },
      {
        "x": 540,
        "y": 301.5
      },
      {
        "x": 414,
        "y": 301.5
      },
      {
        "x": 414,
        "y": 366
      },
      {
        "x": 434,
        "y": 365.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c257bc92-49dd-097b-5db1-323e2dac4e48",
      "port": "error_out"
    },
    "target": {
      "node": "76ec041c-04ab-d752-d3cc-65d372e1f1bc",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2f2af3ed-1c89-802b-b5d9-b409c9b223b6",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "dasharray": "-",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 336,
        "y": 167.9999998
      },
      {
        "x": 411,
        "y": 168
      },
      {
        "x": 411,
        "y": 170.9999998
      },
      {
        "x": 421,
        "y": 170.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7b0e9167-958c-f4ed-4ce6-e3ef79d5bb44",
      "port": "context_ref"
    },
    "target": {
      "node": "c257bc92-49dd-097b-5db1-323e2dac4e48",
      "port": "context_ref_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "41c0831f-456a-c00e-489e-87ca74744655",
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
        "x": 336,
        "y": 191.9999998
      },
      {
        "x": 410,
        "y": 192
      },
      {
        "x": 410,
        "y": 195
      },
      {
        "x": 421,
        "y": 194.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "7b0e9167-958c-f4ed-4ce6-e3ef79d5bb44",
      "port": "error_out"
    },
    "target": {
      "node": "c257bc92-49dd-097b-5db1-323e2dac4e48",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "8ba94d76-2f41-dc88-9e8c-ab44ab0d1b96",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 521,
        "y": 170.9999998
      },
      {
        "x": 531,
        "y": 170.9999998
      },
      {
        "x": 531,
        "y": 315
      },
      {
        "x": 424,
        "y": 315
      },
      {
        "x": 424,
        "y": 341.9999998
      },
      {
        "x": 434,
        "y": 341.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c257bc92-49dd-097b-5db1-323e2dac4e48",
      "port": "socket_ref_out"
    },
    "target": {
      "node": "76ec041c-04ab-d752-d3cc-65d372e1f1bc",
      "port": "socket_ref_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0123e53d-5484-32d6-d448-5591d048eccd",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#009900",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 894.50751953125,
        "y": 375
      },
      {
        "x": 1447,
        "y": 375
      },
      {
        "x": 1447,
        "y": 373
      },
      {
        "x": 1458.8,
        "y": 373
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3fda1024-1bd8-57f1-3cf8-9ea32a221a48",
      "port": "out1"
    },
    "target": {
      "node": "89ac5494-e389-7572-917c-cb0b86e60a4b",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9185cae6-1549-9c2e-bca0-d10e14162680",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#7D1A4C",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 1004.683568359375,
        "y": 185
      },
      {
        "x": 1012.3417841796875,
        "y": 185
      },
      {
        "x": 1012.3417841796875,
        "y": 180
      },
      {
        "x": 1020,
        "y": 180
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c1f71bf8-5602-fe27-534e-399937e8b7f4",
      "port": "clusterOutput"
    },
    "target": {
      "node": "3afb53a8-e64d-2358-4cce-72f3151f167a",
      "port": "data_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2973b5a4-02e4-b84e-8355-380858d4111f",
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
        "x": 1230,
        "y": 169.9999998
      },
      {
        "x": 1235,
        "y": 169.9999998
      },
      {
        "x": 1235,
        "y": 181.9999998
      },
      {
        "x": 1240,
        "y": 181.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b68e90e2-04b5-b73d-66d2-d916f76627dc",
      "port": "message_ref"
    },
    "target": {
      "node": "4a526c46-c42c-450b-8317-efb52aa432c9",
      "port": "message_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "7356ffa7-1ef3-e299-0f62-e7e136c7a62b",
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
        "x": 662,
        "y": 286.8910891089109
      },
      {
        "x": 951,
        "y": 286.8910891089109
      },
      {
        "x": 951,
        "y": 193.9999998
      },
      {
        "x": 1240,
        "y": 193.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "89ac5494-e389-7572-917c-cb0b86e60a4b",
      "port": "f44d547e-4a2d-1b91-1219-5080353cd3f2-out0"
    },
    "target": {
      "node": "4a526c46-c42c-450b-8317-efb52aa432c9",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f5abd992-8c5e-cd02-f53a-62090488ccde",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "f44d547e-4a2d-1b91-1219-5080353cd3f2",
      "targetPortName": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 534,
        "y": 365.9999998
      },
      {
        "x": 620,
        "y": 366
      },
      {
        "x": 620,
        "y": 287
      },
      {
        "x": 632,
        "y": 286.8910891089109
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "76ec041c-04ab-d752-d3cc-65d372e1f1bc",
      "port": "error_out"
    },
    "target": {
      "node": "89ac5494-e389-7572-917c-cb0b86e60a4b",
      "port": "f44d547e-4a2d-1b91-1219-5080353cd3f2-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "9d3b3489-6bca-9cd6-d8f3-433845a6f519",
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
        "x": 662,
        "y": 182
      },
      {
        "x": 951,
        "y": 182
      },
      {
        "x": 951,
        "y": 169.9999998
      },
      {
        "x": 1240,
        "y": 169.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "89ac5494-e389-7572-917c-cb0b86e60a4b",
      "port": "40df04f5-c487-e0ab-b31e-785c7468aa30-out0"
    },
    "target": {
      "node": "4a526c46-c42c-450b-8317-efb52aa432c9",
      "port": "socket_ref_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "600db151-3006-67e6-583e-1d119ae2c6ef",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "40df04f5-c487-e0ab-b31e-785c7468aa30",
      "targetPortName": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 521,
        "y": 170.9999998
      },
      {
        "x": 531,
        "y": 170.9999998
      },
      {
        "x": 531,
        "y": 182
      },
      {
        "x": 632,
        "y": 182
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "c257bc92-49dd-097b-5db1-323e2dac4e48",
      "port": "socket_ref_out"
    },
    "target": {
      "node": "89ac5494-e389-7572-917c-cb0b86e60a4b",
      "port": "40df04f5-c487-e0ab-b31e-785c7468aa30-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "242bb16e-5282-c71d-5e39-01a6820390c9",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "55f8abf4-180f-769d-c66b-92e3cf895976",
      "sourcePortName": "55f8abf4-180f-769d-c66b-92e3cf895976-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#7D1A4C",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 662,
        "y": 391
      },
      {
        "x": 662,
        "y": 301.5
      },
      {
        "x": 890,
        "y": 301.5
      },
      {
        "x": 890,
        "y": 150
      },
      {
        "x": 975.8177734375,
        "y": 150
      },
      {
        "x": 975.8177734375,
        "y": 160
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "89ac5494-e389-7572-917c-cb0b86e60a4b",
      "port": "55f8abf4-180f-769d-c66b-92e3cf895976-out0"
    },
    "target": {
      "node": "c1f71bf8-5602-fe27-534e-399937e8b7f4",
      "port": "clusterType"
    }
  },
  {
    "type": "HoverConnection",
    "id": "357222c1-a742-2923-01bc-6a57dcd06412",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 320.16013584136965,
        "y": 337.60004806518555
      },
      {
        "x": 400,
        "y": 337.5
      },
      {
        "x": 400,
        "y": 354
      },
      {
        "x": 434,
        "y": 353.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "167059a8-2f73-1b3f-67a7-684135398aca",
      "port": "out1"
    },
    "target": {
      "node": "76ec041c-04ab-d752-d3cc-65d372e1f1bc",
      "port": "bind_str_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "169e5461-15ba-8cb5-6ca2-9645e4e9cd55",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#AA2200",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 724.85,
        "y": 128
      },
      {
        "x": 759,
        "y": 128
      },
      {
        "x": 759,
        "y": 121
      },
      {
        "x": 769,
        "y": 121
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "4c94e35d-4479-8a64-efd1-1eacf589ae1a",
      "port": "out1"
    },
    "target": {
      "node": "94eac07c-c6cb-4149-c18e-7f79a90b34c2",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "5d5ee6cb-bc92-990f-fb3e-9ccfb0970212",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#AA2200",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 738.8650390625,
        "y": 168
      },
      {
        "x": 750,
        "y": 167.5
      },
      {
        "x": 750,
        "y": 151
      },
      {
        "x": 769,
        "y": 151
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "ee4a6132-17d5-8185-100b-d0b696752241",
      "port": "out1"
    },
    "target": {
      "node": "94eac07c-c6cb-4149-c18e-7f79a90b34c2",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "3bb5a509-06e1-d629-007a-0b49ace96e92",
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HoverConnection",
    "composite": "89ac5494-e389-7572-917c-cb0b86e60a4b",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 1399.8951171875,
        "y": 238
      },
      {
        "x": 1410,
        "y": 238
      },
      {
        "x": 1410,
        "y": 259
      },
      {
        "x": 1330,
        "y": 259
      },
      {
        "x": 1330,
        "y": 285.9999998
      },
      {
        "x": 1340,
        "y": 285.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "9d81ac06-c8c7-ff8b-ba9d-08c50b5a9a31",
      "port": "out1"
    },
    "target": {
      "node": "8abc3c12-4066-5177-97e5-7f7c90feb9e1",
      "port": "in1"
    }
  }
]
});
