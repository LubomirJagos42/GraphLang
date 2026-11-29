/**
 *  @author LuboJ
 *  @description Arduino lowByte() - Returns low order (rightmost) byte of word.
 *  C++: lowByte(value)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} value - input port
 *  @returns {int} result - output port
 */
HwArduino.Bits.lowByte = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Bits.lowByte",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "16 bit number (word, int).";
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 53.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.docString = "Lower byte 0..255.";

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
        shape = this.canvas.paper.path('M0,32L20,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,32L100,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M31,21L49,21L49,35L31,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'H');
        shape.attr({"x":40.0,"y":29.0,"text-anchor":"middle","text":"H","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Rectangle
        shape = this.canvas.paper.path('M50,21L68,21L68,35L50,35Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#37B1DE","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'L');
        shape.attr({"x":59.0,"y":29.0,"text-anchor":"middle","text":"L","font-size":9,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Bits');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Bits","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'lowByte');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"lowByte","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    docString: "<b>lowByte(value)</b> - HwArduino.Bits.lowByte<br/>Returns low order (rightmost) byte of word.<ul><li><i>value</i> - 16 bit number (word, int).</li><li><i>result</i> - Lower byte 0..255.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["value"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "lowByte({value})", "requires": []}],
    arduinoPythonTemplates: [{"code": "({value} & 0xFF)", "requires": []}],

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
