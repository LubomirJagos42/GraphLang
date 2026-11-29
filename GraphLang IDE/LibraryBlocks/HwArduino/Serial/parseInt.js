/**
 *  @author LuboJ
 *  @description Arduino parseInt() - Looks for next valid integer in incoming serial data (waits up to Serial.setTimeout(), default 1 s).
 *  C++: Serial.parseInt()
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @returns {long} value - output port
 */
HwArduino.Serial.parseInt = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Serial.parseInt",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // value
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.docString = "Parsed integer, 0 on timeout.";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 73.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#F3D957");
        port.setName("errorOut");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.docString = "Error/order output, connect to errorIn of node which must run after this one.";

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
        shape = this.canvas.paper.path('M0,44L20,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,20L100,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,44L100,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M28,17L72,17L72,41L28,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,'123');
        shape.attr({"x":50,"y":30,"text-anchor":"middle","text":"123","font-size":12,"stroke":"none","fill":"#7CFC00","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Serial');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Serial","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'parseInt');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"parseInt","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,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K28GMfWbd0hQujdCTB0qyf0HAffciZnE1GfokKCyj6nDBHXQonTp0mpd1rp1a+zduxe9evVCkSJFVF29evWwevVqZD45wut169ahY8eOKF68uJLl2i48PBwDBw7E8ePHbw6ilfihyHam2bNn4+mnn1Z9OM7QoUORnJyMS5cu4Y033kDVqlVVG2XZzm+aW7BgAbje01TZ/NK1fO+991C5cmXVh/LNmzcH58Y52gjbubCe26+//qr6Nm3aVOnjHDJjwAMExOzbb781NHbp0kXJU5dR6eMFdxBTh8QhQXUhyW0R2L9/P0jS+fPnI437wlrz7t270b59e/z888/a1c1fXrdp0wbLli3D9evXjYaLFy/i66+/xsMPP4yjR48a9daFV155xfg+KI5To0YNtYbr3r07pk6dipMnTxribN+0aROefPJJfPDBBzYfFKdOnUKHDh3w+uuv48yZM6oP5devX49WrVrhww8/tJFXAk5e3nnnHdV3w4YNhqSOwaJFi4w6fy64k5g6bkJQHYls5HFxcahUqRJ27NiBhIQEfPrppwgICFBk5fc3HT58WGk7f/48xo8fr+qrVauG7du3K4KRkA888ICSOXDgAJYuXarKmV9I4o8//liNwS9K7tmzJ+bOnYtVq1bBYrEoYtGaXr16FSQb50QdkydPBsnCckpKCsaNG4c///yTl4qknBfHffDBB1Xd6NGjYU00VenkhR8Gzz//PEh+pk6dOqkeJD4tJsflIfZz586B81aN2su8efMUBsRJu/TJX3pOmY/kuetGhKA5QDY4OBiTJk0CSRcYGKhc3c6dOytNJ06cwPLly1W5VKlS6o1P95JkpgVkQ9myZUGryjJTfHw8s1tS/fr1QZeQY4SFhSkX+a+//lJydEuTkpJU2WKx4J577kF0dLR689Oy1q5dW7WRiCQFL+69914MHjxYuZgVKlTAW2+9haCgIOU2f//999myonfffTf+85//qDnRdR80aJDSxXFOnz6t5sGyP6aJEycaZ2XdfX8B7h7A4/o9MOAdd9yBO++80xiJb/J27doZ1zqJjAqtwHXhoUOHwG8lp4s6ZswYrdbxLwkdGhpqI8Q/3dMrhg8fjvLly4M53W6SVm/T84MHD+LChQvqMrM+rmG5FmYjLai9Dwq2Z068/5IlSxrVXIPyg4sVsbGxuHLlCouScomAEDQHAJYpUwYhISE2PYsVK2Zc04rqb1C6f9z/o5WhVXvuuefUOpWuoNHBToGEytxEcnPrS6+ndaYbHBUVhbvuugt0L1mntzOYpZfZRiLpiX8xQTKxnWvTa9eusehS4oeSxWJxSVaEco6AEDTn2NntSfLSLaVF6tu3L2bMmKHWoSQ2XcE//vhDuYd2FdxooI4bRSOja7pmzRoMGzYMJUqUMOpZoIXu168fWrZseUt0mO2OEi08kyMZafM8AkLQHGB+7NgxMDBj3fXy5cvGZZi2XixYsKD62z4GdNjAgMzOnTsxZcoUNGjQQAWVWJ+TRGvMwA8tNS3kRx99BG53MFBFfVu2bFERYpa5TmbOxGANrWtWia4wyU85SXkHASFoDp4Fo7Tbtm0zejJiuXjxYuOa+4G84Jd9M2eKiIiAvp6kPPcIWZ+bZLFYcPvtt4NW87fffsO0adMMdZwjL+gO62tFBpFo1VnPxMCQ7u4yIpvVGpZyLicRNB0BIWgOIOUbeciQIWqbhW4hAz/cE6UqBpC4t8kyycGciW7pP//8o6Kb77//PhYuXMhqlahDFZy80PLxwANJVbhwYfDggb5u5NYJSaqr0D8kaEHp8rJ+48aN4NhcH/OAxCeffMJqMLjTp08ftXWjKkx+KVCggKGR2zP8gLL2OIxGKdyCgBD0FkicV9CF5aEDuqpFixbFgAED1BqTLubYsWNRsWJFpYQnex566CFVZjCmYcOG4NbLm2++aWxJsJHWlG9alh0lElPXzw8JHjygdWQ93dMff/xRdeeYPXr0UGUGc9inVq1a6ppbBFwLk7gkLCu5XaLvy/La7MQTS7pOjs+AGk9F6XWS20dACGofG7st1atXV3829eyzzxprSZKV+5+PPfaY0Y8uLU8LMVCkWxHugTLAw33RunXrKlluyxw5ckSVnb0wWrt582Z14IDbJNbyJCEtJK05x9bbeLyPa2GOy/H1eu5lktQki8XivogsMSEx9aAWsbBYLNCtvz4fyW9FQAh6KyYu1dBycXuD7iJdT0Zm77///lv6cp+SriRP/FCOp4gY4CFpeLqHdTwlRNeYnXnChnVMLLMuc2KQiFZ4165dymWmLBOJ279/f3UQIas+HJfjU5aJHwxt27a9xbXluGxnYlnXxTLrmL744gu9WuX6qSG2ca1LL0M1aC8k5EsvvaSOJrKdWEyfPh0MpGnN8usAAZcJ6kCHNAkCgoCbEBCCuglYUSsImIGAENQMFEWHIOAmBISgLgJrvcbiX58weutiVxETBHKMgBA0x9B5rqOMlH8REILm32cvd+4DCAhBfeAhyRTzLwJC0Pz77OXOfQCBfEFQBngkef7/s7obc0/wy9tj5AuCehtkGV8QyCkCfk1QHkKXtFV9Zag/45DTN78v9PNrgvrCA5A5CgKOEBCCOkJH2gQBLyOQnwnqZehleEHAOQJCUOcYiYQg4DUEhKBeg14GFgScIyAEdY6RSAgCXkPg/wEAAP//XfFW+QAAAAZJREFUAwBk3v1/5JngXQAAAABJRU5ErkJggg==",

    jsonDocument: [],

    docString: "<b>parseInt()</b> - HwArduino.Serial.parseInt<br/>Looks for next valid integer in incoming serial data (waits up to Serial.setTimeout(), default 1 s).<ul><li><i>value</i> - Parsed integer, 0 on timeout.</li></ul><i>Tip:</i> Set Serial Monitor line ending to avoid extra 0 values.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: [],
    arduinoOptionalInputs: [],
    arduinoOutput: "value",
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "Serial.parseInt()", "requires": []}],
    arduinoPythonTemplates: null,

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
