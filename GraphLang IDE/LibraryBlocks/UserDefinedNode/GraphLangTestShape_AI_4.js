GraphLangTestShape_AI_4 = GraphLang.UserDefinedNode.extend({
NAME: "GraphLangTestShape_AI_4",
init: function(attr)
{
    this._super($.extend({width: 42, height: 42, flagAutoCreatePorts: true}, attr));
},
jsonDocument: [
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_4_2",
    "x": 480,
    "y": 40,
    "text": "4.2",
    "userData": {
      "value": 4.2,
      "datatype": "double"
    }
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_77_19",
    "x": 380,
    "y": 40,
    "text": "77.19",
    "userData": {
      "value": 77.19,
      "datatype": "float"
    }
  },
  {
    "type": "GraphLang.Math.Basic.Add",
    "id": "node_add_1",
    "x": 420,
    "y": 130
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_3_3",
    "x": 280,
    "y": 130,
    "text": "3.3",
    "userData": {
      "value": 3.3,
      "datatype": "double"
    }
  },
  {
    "type": "GraphLang.Math.Basic.Divide",
    "id": "node_divide_1",
    "x": 350,
    "y": 230
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_cast_datatype",
    "x": 360,
    "y": 270,
    "text": "0",
    "userData": {
      "value": 0,
      "datatype": "int"
    }
  },
  {
    "type": "ConvertDatatype",
    "id": "node_convert_to_int",
    "x": 360,
    "y": 330,
    "userData": {
      "targetDatatype": "int"
    }
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_pin_9",
    "x": 190,
    "y": 130,
    "text": "9",
    "userData": {
      "value": 9,
      "datatype": "int"
    }
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_state_true",
    "x": 100,
    "y": 130,
    "text": "true",
    "userData": {
      "value": true,
      "datatype": "bool"
    }
  },
  {
    "type": "HwRaspiZero.IO.Digital.digitalWrite",
    "id": "node_digital_write_1",
    "x": 100,
    "y": 210,
    "userData": {
      "label": "digitalWrite"
    }
  },
  {
    "type": "HwArduino.Time.delay",
    "id": "node_delay_1",
    "x": 230,
    "y": 400,
    "userData": {
      "label": "delay for raspi"
    }
  },
  {
    "type": "GraphLang.Shapes.Basic.ConstantNode",
    "id": "node_const_800",
    "x": 420,
    "y": 450,
    "text": "800",
    "userData": {
      "value": 800,
      "datatype": "int"
    }
  },
  {
    "type": "HwRaspiZero.Time.waitUntilNextMs",
    "id": "node_raspi_delay_1",
    "x": 230,
    "y": 550,
    "userData": {
      "label": "raspi delay"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_4_2_to_add_in1",
    "source": {
      "node": "node_const_4_2",
      "port": "out1"
    },
    "target": {
      "node": "node_add_1",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_77_19_to_add_in2",
    "source": {
      "node": "node_const_77_19",
      "port": "out1"
    },
    "target": {
      "node": "node_add_1",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_add_to_divide_in1",
    "source": {
      "node": "node_add_1",
      "port": "out1"
    },
    "target": {
      "node": "node_divide_1",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_3_3_to_divide_in2",
    "source": {
      "node": "node_const_3_3",
      "port": "out1"
    },
    "target": {
      "node": "node_divide_1",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_divide_to_convert",
    "source": {
      "node": "node_divide_1",
      "port": "out1"
    },
    "target": {
      "node": "node_convert_to_int",
      "port": "variableIn"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_cast_datatype_to_convert",
    "source": {
      "node": "node_const_cast_datatype",
      "port": "out1"
    },
    "target": {
      "node": "node_convert_to_int",
      "port": "castDatatype"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_pin9_to_digitalwrite_in1",
    "source": {
      "node": "node_const_pin_9",
      "port": "out1"
    },
    "target": {
      "node": "node_digital_write_1",
      "port": "in1"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_true_to_digitalwrite_in2",
    "source": {
      "node": "node_const_state_true",
      "port": "out1"
    },
    "target": {
      "node": "node_digital_write_1",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_digitalwrite_err_to_delay_err",
    "source": {
      "node": "node_digital_write_1",
      "port": "errorOut"
    },
    "target": {
      "node": "node_delay_1",
      "port": "error_in"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_convert_to_delay_ms",
    "source": {
      "node": "node_convert_to_int",
      "port": "convertedVariable"
    },
    "target": {
      "node": "node_delay_1",
      "port": "delay_ms"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_delay_err_to_raspidelay_err",
    "source": {
      "node": "node_delay_1",
      "port": "error_out"
    },
    "target": {
      "node": "node_raspi_delay_1",
      "port": "in2"
    }
  },
  {
    "type": "HoverConnection",
    "id": "conn_800_to_raspidelay_in1",
    "source": {
      "node": "node_const_800",
      "port": "out1"
    },
    "target": {
      "node": "node_raspi_delay_1",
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
