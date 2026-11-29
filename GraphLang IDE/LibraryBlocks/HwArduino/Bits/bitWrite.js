/**
 *  @author LuboJ
 *  @description Arduino bitWrite() - Returns copy of number with bit set to bitValue (0 or 1).
 *  C++: out = value; bitWrite(out, bit, bitValue)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {long} value - input port
 *  @param {int} bit - input port
 *  @param {int} bitValue - input port
 *  @returns {long} result - output port
 */
HwArduino.Bits.bitWrite = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Bits.bitWrite",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Original number.";
        // bit
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("bit");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Bit position, 0 is least significant (rightmost) bit.";
        // bitValue
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("bitValue");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "New bit value 0 or 1.";
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.docString = "Number with changed bit.";

        this.persistPorts=false;
    },

    createShapeElement : function()
    {
        var shape = this._super();
        this.originalWidth = 100;
        this.originalHeight= 60;
        return shape;
    },

    createSet: function(){
        this.canvas.paper.setStart();
        // BoundingBox
        shape = this.canvas.paper.path("M0,0 L100,0 L100,60 L0,60");
        shape.attr({"stroke":"none","stroke-width":0,"fill":"none"});
        shape.data("name","BoundingBox");

        // Line
        shape = this.canvas.paper.path('M0,20L20,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,32L20,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,44L20,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,20L100,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Line
        shape = this.canvas.paper.path('M27,28L40,28');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M36,24L40,28L36,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M43,21L52,21L52,35L43,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":47.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M53,21L62,21L62,35L53,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#37B1DE","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'0');
        shape.attr({"x":57.5,"y":29.0,"text-anchor":"middle","text":"0","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M63,21L72,21L72,35L63,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'1');
        shape.attr({"x":67.5,"y":29.0,"text-anchor":"middle","text":"1","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Bits');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Bits","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'bitWrite');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"bitWrite","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    /**
     * @method
     */
    addPort: function(port, locator)
    {
        this._super(port, locator);
        return port;
    },

    /**
     * @method
     * Return an objects with all important attributes for XML or JSON serialization
     *
     * @returns {Object}
     */
    getPersistentAttributes : function()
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

    /**
     * @method
     * Read all attributes from the serialized properties and transfer them into the shape.
     *
     * @param {Object} memento
     * @returns
     */
    setPersistentAttributes : function(memento)
    {
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //size from init(), older schematics stored different sizes which would stretch current shape
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);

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

    symbolPicture: "data:image/png;base64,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",

    jsonDocument: [],

    docString: "<b>bitWrite(value, bit, bitValue)</b> - HwArduino.Bits.bitWrite<br/>Returns copy of number with bit set to bitValue (0 or 1).<ul><li><i>value</i> - Original number.</li><li><i>bit</i> - Bit position, 0 is least significant (rightmost) bit.</li><li><i>bitValue</i> - New bit value 0 or 1.</li><li><i>result</i> - Number with changed bit.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["value", "bit", "bitValue"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "{out} = {value}; bitWrite({out}, {bit}, {bitValue})", "requires": []}],
    arduinoPythonTemplates: [{"code": "{out} = ({value} | (1 << {bit})) if {bitValue} else ({value} & ~(1 << {bit}))", "requires": []}],

    /**
     * @description C++ translation, generated by HwArduino.CommonParent.arduinoTranslate() from arduinoCppTemplates.
     * @returns {string} C++ code
     */
    translateToCppCode: function(){
        return this.arduinoTranslate("cpp");
    },

    /**
     * @description Python translation, generated by HwArduino.CommonParent.arduinoTranslate() from arduinoPythonTemplates.
     * @returns {string} python code (not indented)
     */
    translateToPythonCode: function(funcParams){
        return this.arduinoTranslate("python");
    },

});
