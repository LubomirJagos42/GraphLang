/**
 *  @author LuboJ
 *  @description Arduino example HwArduino.Examples.Time.Millis - same program as official Arduino example millis() reference.
 *  Prints time since start in milliseconds every second.
 *  Wiring: No wiring needed.
 *  Expected: Serial Monitor 9600 baud prints Time: 0, Time: 1000, ...
 *  Open node schematic (double click), compile for embedded target and upload to board. Code before while loop runs once (setup),
 *  error wires define order of nodes.
 */
HwArduino.Examples.Time.Millis = GraphLang.UserDefinedNode.extend({

    NAME: "HwArduino.Examples.Time.Millis",

    docString: "<b>Millis</b> - Arduino example (millis() reference)<br/>Prints time since start in milliseconds every second.<ul><li><i>Wiring:</i> No wiring needed.</li><li><i>Expected:</i> Serial Monitor 9600 baud prints Time: 0, Time: 1000, ...</li></ul>Double click to open schematic, compile for embedded target and upload. See Documentation/arduino_wiki.",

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

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":12,"ry":12,"cx":20,"cy":28,"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Circle");
        // Line
        shape = this.canvas.paper.path('M20,28L20,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M20,28L26,31');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'ms');
        shape.attr({"x":44,"y":33,"text-anchor":"middle","text":"ms","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Example');
        shape.attr({"x":30,"y":9,"text-anchor":"middle","text":"Example","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Millis');
        shape.attr({"x":30,"y":51,"text-anchor":"middle","text":"Millis","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

    jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.WhileLayer",
    "id": "3fcec9c0-a112-e433-a5f1-90fe67afd5ca",
    "x": 229.021484375,
    "y": 30,
    "width": 758.583984375,
    "height": 305,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1,
      "wasTranslatedToCppCode": false,
      "isLoop": true
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_WhileLayer",
    "bgColor": "#F0F0F0",
    "color": "#333333",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "ea92a03a-168d-552f-8290-0fc7de2fa0eb",
        "x": 345.2783203125,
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
        "id": "ea29d49c-ce96-e24e-a511-c80b88f87a98",
        "x": -15,
        "y": 225.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true,
          "executionOrder": -1
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "ea29d49c-ce96-e24e-a511-c80b88f87a98-in0",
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
            "name": "ea29d49c-ce96-e24e-a511-c80b88f87a98-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "ea29d49c-ce96-e24e-a511-c80b88f87a98-out0",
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
            "name": "ea29d49c-ce96-e24e-a511-c80b88f87a98-out0",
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
        "locatorY": 73.9344262295082
      }
    ],
    "ports": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "e1d993e2-4f5c-dec4-3d13-9e484b66a8c2",
    "x": 912.60546875,
    "y": 300,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "bool",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "3fcec9c0-a112-e433-a5f1-90fe67afd5ca",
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
    "id": "41e07a7e-818d-a005-f5a7-2355d9ae0fdb",
    "x": 726.583984375,
    "y": 227.9999998,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "uint",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "3fcec9c0-a112-e433-a5f1-90fe67afd5ca",
    "bgColor": "#FFFFFF",
    "color": "#4286F4",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "1000",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "ffa663e9-9ccc-ce44-ee08-5dcca264e8ea",
    "x": 777.60546875,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_delay",
    "composite": "3fcec9c0-a112-e433-a5f1-90fe67afd5ca",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.println",
    "id": "07b4ec41-e5ba-11c4-4a98-c8849c4afbae",
    "x": 608.583984375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_println",
    "composite": "3fcec9c0-a112-e433-a5f1-90fe67afd5ca",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Time.millis",
    "id": "99e38654-8350-77e2-feb8-193fb5ad349a",
    "x": 464.583984375,
    "y": 130,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Time_millis",
    "composite": "3fcec9c0-a112-e433-a5f1-90fe67afd5ca",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "d17e8975-2977-bfd9-b8db-08e63266f58e",
    "x": 267.021484375,
    "y": 227.9999998,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "String",
      "isTerminal": false,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "composite": "3fcec9c0-a112-e433-a5f1-90fe67afd5ca",
    "bgColor": "#FF3385",
    "color": "#FF3385",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "Time: ",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HwArduino.Serial.print",
    "id": "f218bf30-74a8-0faf-e0e5-184b34f0ff70",
    "x": 320.583984375,
    "y": 220,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": -1
    },
    "cssClass": "HwArduino_Serial_print",
    "composite": "3fcec9c0-a112-e433-a5f1-90fe67afd5ca",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "HwArduino.Serial.begin",
    "id": "a81d41ae-d462-716c-aa53-b916ca8093aa",
    "x": 89.021484375,
    "y": 220,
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
    "id": "508663bf-2e9b-4e0a-88f3-99c159f186c6",
    "x": 38,
    "y": 227.9999998,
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
    "text": "9600",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.LeftTunnel",
    "id": "ea29d49c-ce96-e24e-a511-c80b88f87a98",
    "x": -15,
    "y": 225.5,
    "width": 30,
    "height": 15,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "isTunnel": true,
      "executionOrder": -1
    },
    "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
    "ports": [
      {
        "type": "draw2d.InputPort",
        "id": "ea29d49c-ce96-e24e-a511-c80b88f87a98-in0",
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
        "name": "ea29d49c-ce96-e24e-a511-c80b88f87a98-in0",
        "port": "draw2d.InputPort",
        "locator": "draw2d.layout.locator.InputPortLocator"
      },
      {
        "type": "draw2d.OutputPort",
        "id": "ea29d49c-ce96-e24e-a511-c80b88f87a98-out0",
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
        "name": "ea29d49c-ce96-e24e-a511-c80b88f87a98-out0",
        "port": "draw2d.OutputPort",
        "locator": "draw2d.layout.locator.OutputPortLocator"
      }
    ],
    "bgColor": "#636363",
    "color": "#000000",
    "stroke": 1,
    "radius": 0,
    "dasharray": null
  },
  {
    "type": "HoverConnection",
    "id": "96124e88-2d0f-ceb8-eb35-e95f52a73913",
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
        "x": 420.583984375,
        "y": 263.9999998
      },
      {
        "x": 608.583984375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f218bf30-74a8-0faf-e0e5-184b34f0ff70",
      "port": "errorOut"
    },
    "target": {
      "node": "07b4ec41-e5ba-11c4-4a98-c8849c4afbae",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "292ad19d-77e7-32b4-f4f2-3ccad8c25687",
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
        "x": 765.45654296875,
        "y": 239.9999998
      },
      {
        "x": 777.60546875,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "41e07a7e-818d-a005-f5a7-2355d9ae0fdb",
      "port": "out1"
    },
    "target": {
      "node": "ffa663e9-9ccc-ce44-ee08-5dcca264e8ea",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f8247630-badd-8df0-d20b-55e3045bfa3f",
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
        "x": 308.562109375,
        "y": 239.9999998
      },
      {
        "x": 320.583984375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d17e8975-2977-bfd9-b8db-08e63266f58e",
      "port": "out1"
    },
    "target": {
      "node": "f218bf30-74a8-0faf-e0e5-184b34f0ff70",
      "port": "value"
    }
  },
  {
    "type": "HoverConnection",
    "id": "75cc3869-04c3-a2e6-e0bd-9f5c010431c9",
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
        "x": 76.87255859375,
        "y": 239.9999998
      },
      {
        "x": 89.021484375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "508663bf-2e9b-4e0a-88f3-99c159f186c6",
      "port": "out1"
    },
    "target": {
      "node": "a81d41ae-d462-716c-aa53-b916ca8093aa",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "517c26ed-fb3c-446d-c8d8-9f37e7ced0ff",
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
        "x": 564.583984375,
        "y": 149.9999998
      },
      {
        "x": 586.583984375,
        "y": 149.9999998
      },
      {
        "x": 586.583984375,
        "y": 239.9999998
      },
      {
        "x": 608.583984375,
        "y": 239.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "99e38654-8350-77e2-feb8-193fb5ad349a",
      "port": "time"
    },
    "target": {
      "node": "07b4ec41-e5ba-11c4-4a98-c8849c4afbae",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "e7ed866a-c73f-0c93-f549-4233ddabd0ad",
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
        "x": 951.11298828125,
        "y": 312
      },
      {
        "x": 965.5663085937499,
        "y": 312
      },
      {
        "x": 965.5663085937499,
        "y": 304.5
      },
      {
        "x": 980.01962890625,
        "y": 304.5
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "e1d993e2-4f5c-dec4-3d13-9e484b66a8c2",
      "port": "out1"
    },
    "target": {
      "node": "3fcec9c0-a112-e433-a5f1-90fe67afd5ca",
      "port": "stopTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "09f9752c-4106-690b-9a20-96aee6cb5c8f",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "ea29d49c-ce96-e24e-a511-c80b88f87a98",
      "targetPortName": "ea29d49c-ce96-e24e-a511-c80b88f87a98-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 189.021484375,
        "y": 263.9999998
      },
      {
        "x": 201.521484375,
        "y": 263.9999998
      },
      {
        "x": 201.521484375,
        "y": 263
      },
      {
        "x": 214.021484375,
        "y": 263
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "a81d41ae-d462-716c-aa53-b916ca8093aa",
      "port": "errorOut"
    },
    "target": {
      "node": "3fcec9c0-a112-e433-a5f1-90fe67afd5ca",
      "port": "ea29d49c-ce96-e24e-a511-c80b88f87a98-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "f79368f3-5886-4cd0-fd39-afd8f1ba1d19",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "ea29d49c-ce96-e24e-a511-c80b88f87a98",
      "sourcePortName": "ea29d49c-ce96-e24e-a511-c80b88f87a98-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 244.021484375,
        "y": 263
      },
      {
        "x": 282.302734375,
        "y": 263
      },
      {
        "x": 282.302734375,
        "y": 263.9999998
      },
      {
        "x": 320.583984375,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "3fcec9c0-a112-e433-a5f1-90fe67afd5ca",
      "port": "ea29d49c-ce96-e24e-a511-c80b88f87a98-out0"
    },
    "target": {
      "node": "f218bf30-74a8-0faf-e0e5-184b34f0ff70",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "94b259d6-5694-7e41-5478-b4ac8ae3172c",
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
        "x": 708.583984375,
        "y": 263.9999998
      },
      {
        "x": 777.60546875,
        "y": 263.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "07b4ec41-e5ba-11c4-4a98-c8849c4afbae",
      "port": "errorOut"
    },
    "target": {
      "node": "ffa663e9-9ccc-ce44-ee08-5dcca264e8ea",
      "port": "error_in"
    }
  }
],

    setPersistentAttributes: function(memento){
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //keep size from init(), old schematics stored other sizes
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);
    },

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJgAAACICAYAAAAbFCK6AAAQAElEQVR4AeydCdSVwx/Hf09CZBdFluxlS1JZKscuW7JEslSSg/BaQrJll62sx4m8ZQmJOJKd104SzqljlyVkOd6Qnf595n/nNnfu8t7b+9w789x3Os37zPxm+81vvnfmN/PM85tmC8O/IIEySqCZhH9BAmWUQABYGYUbihYJAAsoKKsEAsDKKt5QeABYwEBZJRAAVlbxlrHwhBTdKIB16tRJgqt+GTQGy40CWGMqDnmbhgRiAdjMmTMluOqTQRw/gVgAFgcjoYzqlEAAWHX2qzetCgDzpiuqk5EAsKx+DYQ4JRAAFqc0Q1lZEggAyxJJIMQpgQCwOKUZysqSQABYlkgCIU4JeAuwa6+9VpZbbrkG3aabbirffvttnDJxWtbUqVNVm3k6ZSSmyr0FmG4f7zoHDRok+Vzfvn2lRYsWOnl4eiaBSgJsiZp+8MEHy80335zXXXrppbLKKqssUdkhU/kl4D3Ayi+CUEM5JVA1APv777+lf//+Sn8ZO3ZshsymTJkiLVu2VPGkI/Lnn3+WESNGyIYbbqjyoO+1atVKTjzxRJk3bx5JlOMl/uqrry6Uceutt6bTr7XWWjJmzBj5888/5cknn5SOHTuqclZbbTW5/PLLRddDIehTlP/AAw/IsGHDZKWVVlJpyUO5CxcuJFlBN3fuXMWbzkv95513nixYsKBgPteRVQOwpZdeWi6++GJp06aN6uBPPvlEyfbzzz+Xc889V9Zff31FJ933338ve+65p4wePVr23ntvmTBhggCezp07y5133qk68vfff1f59Z9Ro0ap8ocMGSI33XSTAKRzzjlHjjrqKBk4cKAcdthhqowNNthALrnkEqmtrdVZ08+amhpVF/xQxj///CP9+vWTG264IZ0ml+ftt9+Wbt26yd133y3HHXecKmOfffYRFkKHHnqozJ8/P1c2L2jeA4xfKb/+fI7RQUtyo402UiBiVXnNNdfIb7/9JpdddpkAMkYVQEbaN954Qz7++GMhzS233CJ00oABA+Sxxx6T/fffX1566SX56KOPSJp2X3zxhRqpANWxxx4rjJLNmzdXtEmTJikQU8aDDz4orVu3lscff1z++OOPdH48jFTwq8ugHkANwObMmUOSLAfQaQPPZ599Ng2qO+64Q+666y554YUX5MYbb8zK5wvBe4A1tIpcd911M2R5yCGHyEEHHaR+5aeffrr61dPx++67bzrdfvvtJz/88IOccMIJaRoeRjdGin///Vdw0LTr0aOHbL755jqopkqmqe2220623nrrNJ1pFqAzdTFCpSMWeRj9SL/Iq/4zCg4dOlS+/vpreeaZZxTN/vP+++8rELHYMfOSbvfdd1cniqdNmyb19fWQvHPeAwzBFlpFmp2LdAEJU+Waa64p48ePF/bJmJKgE286RphZs2aJHoEA0QUXXGAmSfvR4Rix0oSUB4CvsMIKqZBIFEWy1FJLSa5/Xbt2zSJvttlmsvzyy8uMGTOy4iAAPkbiv/76S9DXHn74YdHu6aefVj8E9LOffvqJ5OVxjSjVe4AtSdvWW2892WWXXVTWLbbYQgCbCqT+oIBff/31is6ocPTRRyu9atVVV5U99tgjlSrz0aFDh0xCKgTooihKhfI/mOLRD/OlgKdccYxg0O+//3454ogjMhx8v/vuu/LLL7+EEQwhVco98sgjct999wmdz6+dsFl3bW2t0pm23XZbQR/j18+q8tFHH1WrQTNtXH50KHRDu7z//vtP0M1WXnllO0qFN954Y/VEz6KMXO7HH39UU6VK6NmfqhvBUOiZ5pga0Wt4EoaO7JkWUcAZUViFMcW2SL0JQGf68MMPSVYWp0cjs3AWE4CmS5cuJjntX2ONNdQP5c0331RATEcs8qB39ezZU3bbbTcBZItI3v2vKoAxzbDiYkXG6hOFnSdh6MQzqgEo/L/++mtGh6DTAD70HTo9IzKGACMnq1FdFAsNRiYWBd27d9fkjCc/gB122EEmT54sr7/+ejqOUW/ixIkyffp0tchgwZCO9MjjPcAQ7EknnSSF3HvvvadEylTIXlGfPn2kd+/eisaTMHTiAdjhhx+ulONjjjlGvYJiOkW/YQVKhzKSMW2qAmL8w94cKz+9aNlxxx3lnXfeEV53rbPOOjlrYgHBFssyyywje+21l5xxxhlqUTJ48GBhlcwUetppp6nFRc4CHBO9Bxg76ePGjZNC7ssvv1R7XUyF/JLZoderRp6EoRPPVHnAAQeobYxmzZrJmWeeKexrMWK99dZbctVVV6kpiXrj7htGMAA/fPhwVS/bHEzjBx54YMGqWIjA25FHHqn231DuWfkOHDhQbW+wqClYgMNIbwHGL5VOL8axx8Um6uzZs+Wrr77K2K9CtuxfQSeedFEUCaPVp59+KpTPnhWLAVaKjCqsyphaycs+HPoN/BDWjhUh+trtt9+uSerJiPPUU08JDr8ipv6w1XH11VcLCwrqraurE6a/VLR60BbieCpC6k/btm2FTWGdlydhNnVTSbx8eAswL6UVmCpZAgFgJYssZChFAgFgpUgrpC1ZAgFgJYus9AzoU7n0qtJLSl6OqgAYyjZnrTgmw4qQoywo6+zU4/BDI440pCVP8roreRwnFmDsfbEiAzicxbriiivkoYceEs5OffPNN2p1yGYkjtEDGnGkIS15yEsZlJW8rksGx4kDGMt/RiI2Se+9914BODlEXRSJvJRBWZRJ2UVlDImKlkBiAMa7OEBw9tlnq1Gq6BYWmZDRjbKpg7qKzBaSNSCBRACMaez444/PCyzeLe68885yyimnqGM3vBJ6+eWXVXqAgx8ax5RJQ1rySI5/pKcu6swRHUglSsBrgKGI8yEH01iudgEUgPDKK6/I6NGj1dn4nXbaSXh1wq55FEXqHR1+aMTxeoW05CEvZeQqmzqpGx5yxQdacRLwFmAvvviiDBgwQHi9YzelV69ewkkCgMLLY94p2mkaCpOHvJRBWZRp56FueIAXOy6Ei5OAlwBD2T711FPVStBsBicHmOY4XdC+fXszqlF+yqJMyqYOszBWoPACTyY9+IuTgHcAY7RA2bbZ50MOjg0zzdlxucKcTt11110Fhz9XGptG2dRBXXYcPMGbTQ/hwhIoGWCFi2tcLPoOn3TZpaCYn3/++cK0ZsflCzP1caYLhz9fOptOHdRFnXYcvMGjTQ/h/BLwCmAjR47MmhbpVBTz/E3IHQOwdIzp17SGntRJ3WY6pkt4NGnBX1gC3gCMFR1Ktckuowg77iatkn7qhgezTniEV5MW/Pkl4AXA2NhkW8BkEz2IUcSkufDDA7yYdcMrPJu04M8tAS8Adtttt2Vwx0qOY84ZRIcBeIEnkwWbZzMu+BdLwDnAWP6ze76YJZGampqSFHozbzn8KP7wZJYNz/Bu0oI/WwLOAca2gMkWG55sF5g0H/zwBG8mLzbvZpx/fjccOQUYx2QYCcym88WMGfbJb/MG77TBJx5948UpwDDcZgqE94Lsqps0n/zwBo8mT3YbzLjgF3EKsOeffz6jDzCrlEHwMGDzaLfBQ5adsuQMYOyIc+BPt57jM7zW0WFfn/AIr5o/2kBbdDg8MyXgDGB8Mm+ygh0JVmsmzUc/PMKryZvdFjOuqfudAeyDDz7IkD0GcTMIHgdsXu22eMx6xVlzBrA5c+ZkNBYzSxkEjwMWr2K3xWPWK86aM4Chu5itxRSlGfbZb/Nqt8Vn3ivNmzOA1dfXZ7QVW/QZhJgD2PyKq0ibV7stcdVTDeU4AxiWBk0BYgjXDMft5xtIbITFATSbV7stcfOe5PKcAazcQouiKKMKTDBhMhMjbtiXjwNoGRWEQE4JOAOYuZcEZ5jq5hmXwwY+Wwp2eUxn1113nTCiYdlwSYBm82q3xa6zKYedAcy+IY0RJs6O4MqV1157TZmZtHUm6qE+rBkCtFKnTvJShnZ2WzQ9PMXdqyLMR5odgBlMM4y/sQ67ptwlhGFf7JnmAxpTZylAs3m129JYvqspv7MRrF27dhlyLOfrFhNomMLMNeIwKmmgNbQzb/NqtyWjYU084AxgXKFiyp4bK8xwOfwADUO6nIAoBDS+gyxUv82r3RadFzPp3OqGTX4cl21hxoATGYRxfPyLrXzy8FEJN5AwIhLH1+iEoRNvOi514FM68zpCrvrDZj4HIbEqZKZ35XcGsG222Sajzdy4wa0XGcQyBUyg5Zo6sUidr2p4hFcz3m6LGWf60fm4qsY8z48JA878c64Mwyvcq8RChHxcO0gYIGFaHRqOc2hYnuaWNnOTF9v/r776qjLhDjB9AJkzgPG6hV8qAsOxl/Tcc8/hrZgDaFpHoxO1jsbXRPmYgEd41fG0gbbocKEnpshzxXO1INsnWLrOFc8VgaQhDqDxnSdTehRFwrV+WJxmtOTyL71y5vM6E8jkdeGcAYzG7pK6sAo/jimEZ6UdQONyBmzWYx8ffz4ebB7tNuTLp+l8a8kNH9yixlSp6YxaXGYKKAALZgyiKFLRfNfJJQ4EyKtv/GAaJQ93AXDDGyMht9ORju0XLDnid+mcAoxfrdn4uro6yXWfj5nGpR/e4NHkwW6DGWf7mR7POussdb0zN7thq1+niaJIGJm22mordR0gdl1z3f4BmLT9ffbjOJ+2/fbbC/b6uaaGG3vR2XAsWnT5lX0urs0pwLi2BRuqi9kRdQOHGfbJP2HChAx24J02ZBALBDbZZBNh1NFJmF5NP1cP6nC+J/ohirwZz6Lj5JNPFvJzeRbTPYsAM40rv1OA0Whb35k2bZqg+BLnk4MneDN5snk343L511577VxkRWOKw6lAgT9RFAm3kJijn5mckQvlH70Qo3tmnAu/c4CxjGckMBvPVMFqzaS59MMLPJk8wDO8m7RK+blbkvepbG8wWpkjoeaBFeWFF14o3333nSY5eToHGK3GZCVP7Vgxcf2eDrt+wgs8mXzYPJtxlfKjo1100UXCnUtz584VVpudO3dOV88bB+hpggOPFwDr2rWruirYbD/mxlFYTZoLPzzAi1k3V//Bs0mrlJ9tEo4Loctxz6Q+TYtuxsKA+yeJh59ll102Q+eDVmnnBcBo9LBhw7JuSUOXcPn1NHXDA/xpx81t8KrDlX4CbFaO1MtWByOYngbnz58vGNtjdUk8N7lxuxx+V84bgCEAdAZ+mfi1u/LKK4VRRIcr9aRO6jbrgzd4NGkV9gtbFFzjB9Cpmx8BIIK3Nm3aiOYZYy3s5kMnnSvnFcBY+WgBmQJhFOEKGJRtk14OP3VQF3Xa5cMbPNr0Sod5R8k7TRYeGmiaB95NojOy6iWdprt6egUwhNCzZ0/hnR1+06EHsS2A4Ex6nH7Kpg7qssuFJ3iz6YXCjDa8eGbrAMcLdjM9OhN0HCc0GIF0PH5oxOFIq+N4MjKx0JgxY4ayCkka3KxZs9QZOF58k8618w5gCITl/5gxY7IUVFZyQ4cOFV4As6tO2jgcZVEmZVOHQ374jwAABgNJREFUWSYdCS/wZNKDvzgJeAkwWGe0qK2tzVL8iWPDs1+/fsqOGO8Pmdagl+LIQ96amhqhLMq08zP9wAO82HEhXJwEvAUY7KPv3HPPPVlbGMTheC/Iig7bXQAFxZxpjndyCxYsEI6r4PBDI440pCUPeSmDsmzHVgR1w4MdF8LFS8BrgOlmAARMVrJ7rmnmk+MzAAXFnGmud+/e0r17dyE9Dj804khDWvKYZWg/6amLOjUtPJdcAokAGM1j/4ezTyjbgABanI4yKZs6qCvOsptyWYkBmO4klG1AMH78eDV15noPp9M29CQvUyFlUSZlN5QnxJcmgcQBTDePYzJMY3wxxGbj8OHDhQN3jEQAh9VfFEXqtjX80IgjDWnJQ17KoCxdbnjGK4HEAswUA4p43759hStgGIkADmfTObuOww+NONKQljxmGcFfHglUBcDKI5pQahwSCACLQ4qhjLwSCADLK5oQEYcEyg+wOLgMZSRWAgFgie26ZDAeAJaMfkoslwFgie26ZDAeAJaMfkoslwFgie26ZDAeAJaMfnLBZSx1Jhpg2F7gPaPpOOdVX1+fJRyO5/Tp00edkjXTDx48OJ126tSp6XheJZmf35t18VIcAyVkJA1pdZmUAR2HX9NJQ1roTcklGmC5Oorjz5999llWFHa0sJyTFREIZZVA1QGMbwK1eSNTcnwMMW/ePJMU/BWQQFUBLIoiJTK+5GFKVIHUH32vYxT9P02KnPHgyx2+zMHxRQ9f9mQkKDEQd3klVu9F8qoCGB2KVJkKmRLx47AGqAHG2S/9aT1xpotbZ2qoPEA8ZMgQ4aya1tVatWqlzrVxzMjkLan+qgIY9rEAD1MhU6LuFK7bwxINYT6n5+naYVoJO6tYyTEXJXygwhdOPXr0kClTprhms9H1VxXA2rVrJ3xGj1T0iIWfCxmwbbriiisKn6DxhO7KYUOCVSkmlvhBPPHEE8KqFFurI0eOVGzxWR0f6mrjJoqYwD9VAzA6iukPRz+g6DMyoIvxmT00LAy2b99esMlK2JXD3JIeYVu3bi1t27ZVZjMxj8nX2l26dFGsYdyEbzdVIKF/qgZgyD+KIvW5Gn7Mgs+ePVvQxdDJoDGFYrwNv0uHvoVpJXhgSwW7rOiPEydOFFbBdXV1aXMA5j4d6ZPmqgpgCJ+vsZs3by5MiUyNjBToZMTxOZo2803YlWMat3VB7H4NGjRIMF6C0RIu7GLKdMVjXPVWHcAwW6RvpGVq5GMPhMWo0alTJwFgABCaKwcvfADcrVu3nCxgqnzEiBHKbELSV5NVAzAUd+4gwtJfx44dVcehv+jLDdotWgDg0NUwPakSOPyD3sVCBAAxDcK7zQ7bKxiYY1/OjktKuGoAhuLOyMDoxPKfDmCaRNHHz31CPuhf8KJdFEXSoUMHwewlCj3K/9ixY9U0qdPw6otVpw4n7Vk1AFOCT/1hKoyizB17dB7Al0ri9MGlCfwYcGybAKAoitSGK5d1jRo1Ks0fNsZYXaYJCfNUJcAYrdgd130BsPSopmkun7169RJ4hIfp06cLlgoBGWHsrU6aNAmvcly6wLSvAgn8UzUAA0Qo8PQBl1rp/TDCXICA/oW/RYsWQjx+Vw79a9y4cWk+MM3Je09GNFaYmDWAN+5B4tKFKIoIJtJVDcBQ3FHg6QVAZAKMrQs9CgDEli1bksypw04G+3RYVmRbQjPDj2TLLbdUdw9NnjxZfNMbNZ/FPhMNMF6lsMLCcYICfUU3fOSiVy7QcawkAZ2OQweCjsOv6Wx2QsPxIppRRcflq4s0pCUPjjJ0HvzQcKQhrY7jiR1VbGXwrpQ0ON5FMm32799fHX4kXZJdogGWZME3Fd4DwJpKTztqZ5EAc8RdqDbxEggAS3wX+t2AADC/+yfx3AWAJb4L/W5AAJjf/ZN47gLAEt+FfjcgFoDxcjm4TuKjDBrDUxzQjQVgcTASyqhOCTQKYJx1D26mVLsMGgP9RgGsMRWHvE1DAgFgTaOfnbUyAMyZ6JtGxQFgTaOfnbUyAGxJRR/yFSWBALCixBQSLakE/gcAAP//mp+5+wAAAAZJREFUAwCzp5KDUlT7/QAAAABJRU5ErkJggg==",

});
