Demo.File.FileMultipleWrite = GraphLang.UserDefinedNode.extend({
NAME: "Demo.File.FileMultipleWrite",
init: function(attr)
{
    this._super($.extend({width: 42, height: 42, flagAutoCreatePorts: true}, attr));
},
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.Loop2.ForLoop",
    "id": "6bf58a79-cc80-e3e1-9def-865c9010c540",
    "x": 357,
    "y": 143,
    "width": 279,
    "height": 224,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "executionOrder": 1,
      "wasTranslatedToCppCode": false,
      "isLoop": true
    },
    "cssClass": "GraphLang_Shapes_Basic_Loop2_ForLoop",
    "bgColor": "#F0F0F0",
    "color": "#0000FF",
    "stroke": 3,
    "radius": 0,
    "dasharray": null,
    "labels": [
      {
        "type": "draw2d.shape.basic.Label",
        "id": "6706be01-3e49-fcfe-bcf5-80f0e13cfdee",
        "x": 111.9892578125,
        "y": -26,
        "width": 47.6845703125,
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
        "text": "ForLoop",
        "outlineStroke": 0,
        "outlineColor": "none",
        "fontSize": 12,
        "fontColor": "#080808",
        "fontFamily": null,
        "locator": "draw2d.layout.locator.TopLocator"
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "a1ccca16-35bd-3d2f-6181-f2660b8a9e7f",
        "x": -15,
        "y": 108.96271186440678,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "a1ccca16-35bd-3d2f-6181-f2660b8a9e7f-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "a1ccca16-35bd-3d2f-6181-f2660b8a9e7f-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "a1ccca16-35bd-3d2f-6181-f2660b8a9e7f-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "a1ccca16-35bd-3d2f-6181-f2660b8a9e7f-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.LeftRelPortLocator",
        "locatorX": 15,
        "locatorY": 48.644067796610166
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "1dd8b34b-138f-b2d8-0991-245a6d5c9d32",
        "x": -15,
        "y": 71.75593220338985,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": -360,
        "userData": {
          "isTunnel": true,
          "parentLoop": "6bf58a79-cc80-e3e1-9def-865c9010c540"
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "1dd8b34b-138f-b2d8-0991-245a6d5c9d32-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "1dd8b34b-138f-b2d8-0991-245a6d5c9d32-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "1dd8b34b-138f-b2d8-0991-245a6d5c9d32-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "1dd8b34b-138f-b2d8-0991-245a6d5c9d32-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": "",
        "locator": "GraphLang.Utils.LeftRelPortLocator",
        "locatorX": 15,
        "locatorY": 32.03389830508475
      },
      {
        "type": "GraphLang.Shapes.Basic.LeftTunnel",
        "id": "22793ce9-0cfd-966c-1083-f06a3484c8f9",
        "x": -15,
        "y": 182.6169491525424,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_LeftTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "22793ce9-0cfd-966c-1083-f06a3484c8f9-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "22793ce9-0cfd-966c-1083-f06a3484c8f9-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "22793ce9-0cfd-966c-1083-f06a3484c8f9-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "22793ce9-0cfd-966c-1083-f06a3484c8f9-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.LeftRelPortLocator",
        "locatorX": 15,
        "locatorY": 81.52542372881356
      },
      {
        "type": "GraphLang.Shapes.Basic.RightTunnel",
        "id": "6d8c4d63-2784-c9ed-3b13-4d81005e30a9",
        "x": 264,
        "y": 152.5,
        "width": 30,
        "height": 15,
        "alpha": 1,
        "angle": 0,
        "userData": {
          "isTunnel": true
        },
        "cssClass": "GraphLang_Shapes_Basic_RightTunnel",
        "ports": [
          {
            "type": "draw2d.InputPort",
            "id": "6d8c4d63-2784-c9ed-3b13-4d81005e30a9-in0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_InputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 1,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "6d8c4d63-2784-c9ed-3b13-4d81005e30a9-in0",
            "port": "draw2d.InputPort",
            "locator": "draw2d.layout.locator.InputPortLocator"
          },
          {
            "type": "draw2d.OutputPort",
            "id": "6d8c4d63-2784-c9ed-3b13-4d81005e30a9-out0",
            "width": 8,
            "height": 8,
            "alpha": 1,
            "angle": 0,
            "userData": {
              "datatype": "undefined"
            },
            "cssClass": "draw2d_OutputPort",
            "bgColor": "#4F6870",
            "color": "#1B1B1B",
            "stroke": 3,
            "dasharray": null,
            "maxFanOut": 9007199254740991,
            "name": "6d8c4d63-2784-c9ed-3b13-4d81005e30a9-out0",
            "port": "draw2d.OutputPort",
            "locator": "draw2d.layout.locator.OutputPortLocator"
          }
        ],
        "bgColor": "#FDC11D",
        "color": "#000000",
        "stroke": 1,
        "radius": 0,
        "dasharray": null,
        "locator": "GraphLang.Utils.RightRelPortLocator",
        "locatorX": 15,
        "locatorY": 68.08035714285714
      }
    ]
  },
  {
    "type": "HwRaspiZero.File.writeLine",
    "id": "b58ba4f7-831c-b461-d0e0-bdec62c2ade6",
    "x": 483,
    "y": 260,
    "width": 100,
    "height": 60,
    "alpha": 1,
    "angle": 0,
    "userData": {},
    "cssClass": "HwRaspiZero_File_writeLine",
    "composite": "6bf58a79-cc80-e3e1-9def-865c9010c540",
    "bgColor": "none",
    "color": "#1B1B1B",
    "stroke": 0,
    "radius": 0,
    "dasharray": null,
    "labels": []
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "d2b7266d-4253-c899-99d8-405678035d76",
    "x": 219,
    "y": 132,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int",
      "isTerminal": true,
      "nodeLabel": "line_write_count"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#0000FF",
    "color": "#DD2241",
    "stroke": 3,
    "radius": 0,
    "dasharray": "-",
    "text": "1",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "b89d8436-746e-d0e4-1489-7854cbf969e2",
    "x": 93,
    "y": 286,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "string",
      "isTerminal": true,
      "nodeLabel": "line_text"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#FF3385",
    "color": "#DD2241",
    "stroke": 3,
    "radius": 0,
    "dasharray": "-",
    "text": "defaultString",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#000000",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.PointerDatatypeNode",
    "id": "869aaa75-b12d-ca16-19da-956f36f751ff",
    "x": 114,
    "y": 217,
    "width": 24.5615234375,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "int*",
      "isTerminal": false,
      "nodeLabel": "file_pointer"
    },
    "cssClass": "GraphLang_Shapes_Basic_PointerDatatypeNode",
    "bgColor": "#0000FF",
    "color": "#0000FF",
    "stroke": 1,
    "radius": 0,
    "dasharray": null,
    "text": "int*",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "f77a194d-7275-ac11-8dba-74e675af3acd",
    "x": 38,
    "y": 378,
    "width": 16,
    "height": 21,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "datatype": "clusterDatatype_a69cb9cbaeb7f240cb0ea4ad59661926_errorDatatype",
      "isTerminal": true,
      "nodeLabel": "error_in"
    },
    "cssClass": "GraphLang_Shapes_Basic_ConstantNode",
    "bgColor": "#7D1A4C",
    "color": "#DD2241",
    "stroke": 3,
    "radius": 0,
    "dasharray": "-",
    "text": "HwArduino.SystemConstants -> errorDatatype",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#AAAAAA",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "GraphLang.Shapes.Basic.TerminalOutput",
    "id": "b4924aca-3f6e-36a4-c436-a0dbb6475651",
    "x": 728,
    "y": 292,
    "width": 79.59375,
    "height": 25,
    "alpha": 1,
    "angle": 0,
    "userData": {
      "isTerminal": true,
      "datatype": "errorDatatype"
    },
    "cssClass": "GraphLang_Shapes_Basic_TerminalOutput",
    "bgColor": "#626262",
    "color": "#FF0000",
    "stroke": 3,
    "radius": 0,
    "dasharray": "-",
    "text": "error_out",
    "outlineStroke": 0,
    "outlineColor": "none",
    "fontSize": 12,
    "fontColor": "#FFFFFF",
    "fontFamily": null,
    "editor": "draw2d.ui.LabelInplaceEditor"
  },
  {
    "type": "HoverConnection",
    "id": "9ee2ea61-b3c6-1d67-ae19-6a23c5e26386",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "6d8c4d63-2784-c9ed-3b13-4d81005e30a9",
      "sourcePortName": "6d8c4d63-2784-c9ed-3b13-4d81005e30a9-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 651,
        "y": 303
      },
      {
        "x": 710,
        "y": 303
      },
      {
        "x": 710,
        "y": 306
      },
      {
        "x": 728,
        "y": 306
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6bf58a79-cc80-e3e1-9def-865c9010c540",
      "port": "6d8c4d63-2784-c9ed-3b13-4d81005e30a9-out0"
    },
    "target": {
      "node": "b4924aca-3f6e-36a4-c436-a0dbb6475651",
      "port": "out1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "0d810f1e-f9ad-c6df-c89f-b90bd5ffbca1",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "a1ccca16-35bd-3d2f-6181-f2660b8a9e7f",
      "sourcePortName": "a1ccca16-35bd-3d2f-6181-f2660b8a9e7f-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 372,
        "y": 259.4627118644068
      },
      {
        "x": 450,
        "y": 260
      },
      {
        "x": 450,
        "y": 292
      },
      {
        "x": 483,
        "y": 291.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6bf58a79-cc80-e3e1-9def-865c9010c540",
      "port": "a1ccca16-35bd-3d2f-6181-f2660b8a9e7f-out0"
    },
    "target": {
      "node": "b58ba4f7-831c-b461-d0e0-bdec62c2ade6",
      "port": "text"
    }
  },
  {
    "type": "HoverConnection",
    "id": "abaf075d-7588-0961-1131-94df263919c3",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "a1ccca16-35bd-3d2f-6181-f2660b8a9e7f",
      "targetPortName": "a1ccca16-35bd-3d2f-6181-f2660b8a9e7f-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#FF3385",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 174.58828125,
        "y": 298
      },
      {
        "x": 330,
        "y": 298
      },
      {
        "x": 330,
        "y": 259.5
      },
      {
        "x": 342,
        "y": 259.4627118644068
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b89d8436-746e-d0e4-1489-7854cbf969e2",
      "port": "out1"
    },
    "target": {
      "node": "6bf58a79-cc80-e3e1-9def-865c9010c540",
      "port": "a1ccca16-35bd-3d2f-6181-f2660b8a9e7f-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "01d331c8-5da2-8c46-6d01-9abbf008096a",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "1dd8b34b-138f-b2d8-0991-245a6d5c9d32",
      "sourcePortName": "1dd8b34b-138f-b2d8-0991-245a6d5c9d32-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 372,
        "y": 222.25593220338985
      },
      {
        "x": 470,
        "y": 222.5
      },
      {
        "x": 470,
        "y": 280
      },
      {
        "x": 483,
        "y": 279.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6bf58a79-cc80-e3e1-9def-865c9010c540",
      "port": "1dd8b34b-138f-b2d8-0991-245a6d5c9d32-out0"
    },
    "target": {
      "node": "b58ba4f7-831c-b461-d0e0-bdec62c2ade6",
      "port": "fileRef"
    }
  },
  {
    "type": "HoverConnection",
    "id": "ba9e38ce-7cad-b45f-6d52-d971a5c2e53d",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "1dd8b34b-138f-b2d8-0991-245a6d5c9d32",
      "targetPortName": "1dd8b34b-138f-b2d8-0991-245a6d5c9d32-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#4286F4",
    "outlineStroke": 0,
    "outlineColor": "#303030",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 143.05751953125,
        "y": 229
      },
      {
        "x": 330,
        "y": 229
      },
      {
        "x": 330,
        "y": 222.5
      },
      {
        "x": 342,
        "y": 222.25593220338985
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "869aaa75-b12d-ca16-19da-956f36f751ff",
      "port": "out1"
    },
    "target": {
      "node": "6bf58a79-cc80-e3e1-9def-865c9010c540",
      "port": "1dd8b34b-138f-b2d8-0991-245a6d5c9d32-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "2b57ed79-5238-5786-d05e-d9c73d525edd",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "sourceTunnel": "22793ce9-0cfd-966c-1083-f06a3484c8f9",
      "sourcePortName": "22793ce9-0cfd-966c-1083-f06a3484c8f9-out0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#129CE4",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 372,
        "y": 333.11694915254236
      },
      {
        "x": 470,
        "y": 333
      },
      {
        "x": 470,
        "y": 304
      },
      {
        "x": 483,
        "y": 303.9999998
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "6bf58a79-cc80-e3e1-9def-865c9010c540",
      "port": "22793ce9-0cfd-966c-1083-f06a3484c8f9-out0"
    },
    "target": {
      "node": "b58ba4f7-831c-b461-d0e0-bdec62c2ade6",
      "port": "errorIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c9c6bd58-dc7d-5877-5c95-0987b6333b2c",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "22793ce9-0cfd-966c-1083-f06a3484c8f9",
      "targetPortName": "22793ce9-0cfd-966c-1083-f06a3484c8f9-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#7D1A4C",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 308.29912109375,
        "y": 390
      },
      {
        "x": 332,
        "y": 390
      },
      {
        "x": 332,
        "y": 333.11694915254236
      },
      {
        "x": 342,
        "y": 333.11694915254236
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "f77a194d-7275-ac11-8dba-74e675af3acd",
      "port": "out1"
    },
    "target": {
      "node": "6bf58a79-cc80-e3e1-9def-865c9010c540",
      "port": "22793ce9-0cfd-966c-1083-f06a3484c8f9-in0"
    }
  },
  {
    "type": "HoverConnection",
    "id": "09b65d5e-4435-fbf2-c98b-b8865bb4acd0",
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
        "x": 240.721875,
        "y": 146
      },
      {
        "x": 345,
        "y": 146
      },
      {
        "x": 345,
        "y": 165.4
      },
      {
        "x": 355.047,
        "y": 165.4
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "d2b7266d-4253-c899-99d8-405678035d76",
      "port": "out1"
    },
    "target": {
      "node": "6bf58a79-cc80-e3e1-9def-865c9010c540",
      "port": "iterationTerminal"
    }
  },
  {
    "type": "HoverConnection",
    "id": "c1fdc8e9-86ae-fcbf-77bc-f317de32a819",
    "alpha": 1,
    "angle": 0,
    "userData": {
      "targetTunnel": "6d8c4d63-2784-c9ed-3b13-4d81005e30a9",
      "targetPortName": "6d8c4d63-2784-c9ed-3b13-4d81005e30a9-in0"
    },
    "cssClass": "HoverConnection",
    "stroke": 1.35,
    "color": "#636363",
    "outlineStroke": 0,
    "outlineColor": "none",
    "policy": "draw2d.policy.line.LineSelectionFeedbackPolicy",
    "vertex": [
      {
        "x": 583,
        "y": 303.9999998
      },
      {
        "x": 610,
        "y": 304
      },
      {
        "x": 610,
        "y": 303
      },
      {
        "x": 621,
        "y": 303
      }
    ],
    "router": "AI_Router_1",
    "radius": 5,
    "source": {
      "node": "b58ba4f7-831c-b461-d0e0-bdec62c2ade6",
      "port": "errorOut"
    },
    "target": {
      "node": "6bf58a79-cc80-e3e1-9def-865c9010c540",
      "port": "6d8c4d63-2784-c9ed-3b13-4d81005e30a9-in0"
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
setPersistentAttributes : function(memento){
    this._super(memento);
    this.resetChildren();
    $.each(memento.labels, $.proxy(function(i,json){
        var figure =  eval("new "+json.type+"()");
        figure.attr(json);
        var locator =  eval("new "+json.locator+"()");
        this.add(figure, locator);
    },this));
}
});
