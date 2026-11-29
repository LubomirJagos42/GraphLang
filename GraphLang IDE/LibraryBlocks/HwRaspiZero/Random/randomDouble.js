/**
 *  @author LuboJ
 *  @description randomDouble(min, max)
 *  Returns pseudo random real number in range min..max.
 *  C++: (({min}) + (({max}) - ({min})) * (rand() / (RAND_MAX + 1.0)))
 *  python: random.uniform({min}, {max})
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {double} min - input port, Lowest value.
 *  @param {double} max - input port, Highest value.
 *  @returns {double} result - output port, Random number.
 */
HwRaspiZero.Random.randomDouble = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Random.randomDouble",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // min
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("min");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "double";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Lowest value.";
        // max
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("max");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "double";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Highest value.";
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
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "double";
        port.userData.docString = "Random number.";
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
        // Line
        shape = this.canvas.paper.path('M80,44L100,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M36,17L60,17L60,41L36,41Z');
        shape.attr({"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":42,"cy":23,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":54,"cy":23,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":48,"cy":29,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":42,"cy":35,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":2,"ry":2,"cx":54,"cy":35,"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Circle");
        // Label
        shape = this.canvas.paper.text(0,0,"Random");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Random","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"random");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"random","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AexdCXQUxda+wyKyJYAge8Ia4LgAsh9UkB0BZRGQRURBETi8I4ugLCoQfOKR9SgCAiooiqCsyvLgIZsiPzs+CGENJICCoGHzBJL5+6tMtZNxeqZmpnsmM3NzUl3Vt27dqv66v75V1ZVKHuIfRoARyLUIMEFz7a3hhjECRExQfgoYgVyMABM0F98cbhojwAQN3TPANTMCXhFggnqFiBUYgdAhwAQNHfZcMyPgFYGIJmidOnXsHCIfA69PeRgrRDRBw/i+cNOtRSBsrEcFQQ8cOEAcIg+DsGFZAA2NCoIGgA8XZQRCigATNKTwc+WMgGcEmKCe8eFcRiCkCEQgQUOKJ1fOCJiKABPUVDjZGCNgLgJMUHPxZGuMgKkIMEFNhZONMQLmIsAENRfPKLfGl282AkzQABDF4of77ruPChYsaBjq1atH33zzDWVmZgZQU+BFL126RAkJCTRw4MDAjbGFoCHABDUBajz4ixYtoqVLl+YII0aMoNTUVOrbty/NmjWL7HY78Q8j4AsCTFBf0DLQLV26NHXq1Im6dOmSI0yZMoW2b99OZcqUoQ8//JBSUlIMLLCYEXCPABPUPS6mSeFdmzVrRhcuXKDjx4+bZpcNRQcC6gSNDjxMv0qbzUb58uUTdu/evStiHDAmxdi0QYMGVLhwYTGGRdyiRQv66aefoCLCjRs3qE2bNmLseOzYMWrVqpXQxbgXaciEotPhxIkTwpPDHsJrr71GsOOkoid///13Gj58OJUsWVLYjYmJoSFDhlBaWpqugwTGrmgHxt3oKcCubAPqu3btGg0bNoxQHvJHH32Ujhw5gqIcAkCACRoAeCpFr169SklJSVSsWDGqVKkS4Qdj0bFjx4qxaWxsrOj+Ll68mPr370979+6l7t2709GjR6Gqhx07dlDr1q0pPj6eoAsS7dmzR8icdQ8dOkSPP/646FqPGzeOFi5cKAj/wgsv0O3bt3V7SJw7d46aN28udHr27CnsvvTSS/T5558L+eHDh6GmBxAR5Lxz544oA5u7du2iZ555htq3b0/Inz9/Pg0ePFj89RCu5/Lly3p5TviOABPUd8yUSoCEp06dokGDBtG+ffsE6WrUqCHKoru7bds2atu2La1du1YQE6TEOBUBXm3z5s1CVx5AJkw6LViwQNiaNm0aTZ06laD7448/CjV4aMgzMjJow4YNhJfAs88+S1u3bqVatWrRlStXhB4O0B0/fjydPn1aEBP1og0ov2bNGvrtt99o4sSJOUiNmeCuXbvS6tWrCXZnz55NnTt3puTkZKpataq4FsinT59Oo0aNInh39qJA2//ABPUfO70kvFupUqVEFxHdO4RChQrRgw8+SBs3bhREAZlkV7d8+fK0e/duWrVqlSijG9ISKIOy8FLaqf6LiSh4L5vNpssaNmwoyv/5559Cdv78eeE50RWtW7eukOGQP39+8RKQ9UN28uRJwkvgqaeeoo4dO0KkB3RPn3zyScJ1wSvKDJSHt8ybN68Q4bx+/foi3aNHD0I94kQ7PPLII2LW2tVra1n86wMCTFAfwDJSxUSQ/MyC7mfv3r2Fart27QhEmDBhgiCSEDodMA7FWO+7774jeB085OjG3rp1y0mLiLSzEiVKiPGdltR/8+TJQzabTUxAQXjmzBnh+UBOkAcyGapUqUJly5aVp2JGGeNGd7ooC+Jdv36dQHpZ6J577nF7HXghVahQQaqJGDZEgg8BIZAnoNJcWCAA7yY/s6CbiG7oRx99JLwnxmbongpFpwO808MPP0zVqlUTYziMF9El7tatmz6p5KQuJnEKFCjgLNLT0oPCW6FrLT2cruAmgS4uxCq60EPAogxnkkOGYLPZCC8L4h/TEWCCmg4pCa/Wp08fwiQKJnASExPJucsKWa9evQgTSEuWLKGLFy+KsR7Gqs8//zz5+wNPZrPZlFYtSQ8HL+5vfVzOegSYoBZhjPHY6NGjqXLlymJWFBMrsipM6mByB583MKbDDK/Mg7eV3k3KVGPUdf/994tZ27/++itHMbwEUKcUYja4ePHibnVRP2aTixYtShUrVpRFOA4BAkxQC0EHCTD+RLcTXhTjTVRXpEgRRISuKfLEiXZA/owZM7QUUXp6uoh9OYBM6FJv2rRJzOLKsvDe6HY7j23RtcZ3VFddlNm5cyd9//331LhxY6pevTpE0RtCfOVMUItvAD5DYEYUq4hmzpwpZjYxS4rPEjgfOXIkrVy5kjAGxcwnPpFgFhdk9bVp6La+8cYbhAmhfv36EWx/9dVXYtHCJ598ksMcdPHSkLpDhw6l5cuXizKY2YX3fPvtt91OCuUwxCeWIsAEtRReEg/4m2++KRYq4CM+ureY8QQpmzRpQphMwqzvunXraM6cObRlyxaqWbOm+LYID+tr8+Li4sTnE9icO3euGAeje/vpp5/+o7sqdbGYf9myZQRSf/bZZ2IBxc8//0x4YfhaP+ubiwATNAA88YkC4zp0E2W31Z252rVri4kgEK5p06ZCBV1HfIfEzCsCVgBhBhefU7A6B4vsscoIdmEfAWlR2HGQ9aP76hCJCLPKIOfNmzf1ySd8wsGCAne6eDFgEQPagRjn+FYrjDkOKIfyZcqUcUiyI3hpYIC2ZEuyjx06dBB1I86W8NEfBJig/qDGZRiBICEQ1QQNEsZcTYQhoPUu5mrDlKDMnjFBI+zh4csJCgKDtNn3ZI2oH1lNVCZoUO4nVxKhCLxiNVE9ErRcuXIvRCiwfFmMgJkIWEZUjwS12WyLNDd+hIlq5r1kW0AgQoPpRPVIUAeIDzJRHUj4EOGzQyQFHy6dVYlMI6oKQeneKuIPjZmo/OgxAr4hEDBRlQha5bMNVO7196hA5QQ0j4kKFDgwAuoI+E1UJYJSZhbFtutGVT9ZT2XHTGWiqt8Y1mQEnBHwmahKBM26m0X2u5mUpcWxrbtQ5Y+/o7Kj/k0FKolvta4e1blBnHYggN3wwik4ms2RNQgoE1WJoHbNg9oz7QRPitiunce07kqV562jMiPeYaJacxPZapghUGXRRirW4VlfWu2VqGoE1Tyn3eFBEdudzmNadqb4D9dQ6VcT6Z746mgce1SgwCHqEMhXOo7uH/ImVZq/nmLb9/Tl+g2JqkbQLK2LCw/qiO2OmBwxzmNadKFKH6yi0v8CUauhcYKo8fHx9po1a9rr1KkT9IBGcIh8BIL9bBki6uBD/rIaUQdrRJ33PcW2C4yoagTVvCc8Z5YWIyCNgDQC0ggirTWStN6w4UVwhpUIsO0QIoDnHwFc0IM9K6AWqRFU857wknYtdvaazufpm1fSuX91pd8+eJMyzp1Eo36x2+0vpqSk2JKSkmwHDx4MekAjwiGsX7+eBgwYQI0aNRIBacjMajtswaZV9s1qp792gv1sGbVT8iEj9Sz9NncypQztROkblxupu5PPtdlsCWlpaYNTU1NPQEGNoJrntDuNO7PfDlq3V5P/qRHz/HCNmHPeoozzfxNTq+ShCxcu5NxnAzVyyIEA9sPFDvD79+8nbHeCgDRkyMuh7McJbMAWbMI2AtKQIc8Pk1zEAIGM82c0YibSuWFPUfqmwIgpq8gjE55ivBns2sytHR7UEaf/dxWljupOV+ZO1Ih5CsWFx2RiAgq1AM+GbTeNtJEHHaN8b3KUhQ0jPeRBxyif5b4hcH54Z7q+eYUvhea6ekzXwmoE1TxllsODpm9dTaljetCV+ZMoI5WJ6QqoL+crVni/mSo6RnWqlFXRMbLP8hwI+HLilZjSmBpBtYmfG9vWUNrYZ+n3BZPpDhNT4hdQ/Msvv3gtr6JjZESlrIqOkX2W+4yAMjGlZSWCXhjfm35flEh30k6jHHdlgQIHRkAdAZ+JKU0rEZSJKeEyN8Z/MvNmUUXHyIZKWRUdI/ss94qA38SUllUIyh5TomVyjH/74M2kio6RDZWyKjpG9lluiEDAxJSWPRIU3zF5VhZQWRPwbxqee+45Q+PIg46hgpcMlIUNIzXkQccon+U+I2AaMWXNHgnK3zElTNbFI0aMoHfeeUfs4o7/v4mAHd0hQ16gNcMGbMEmbCMgDRnyArXP5QUCphNTWNUOHgmq5fNvEBCAF1u4cCHh3y0gIA2ZWVXDFmzCNgLSkJllP4rtWEZMiSkTVCLBMSOgjsA8bwsM1E151mSCesYnV+Zi9U8kr63NCXruO9PmZV6Ra2Wtbp1HgvJ2m1bD77t9rJ/FOlqsp8W6WgSkIUOe7xa5RG5GwCNBNTfO++LmorsHz4n1s0ZNQh50jPJZHn4IeCSo43LEH17zBtYONEIYqaybVdEJ4SVw1T4ioEJQ3hfXR1CtUldZN6uiY1X72K75CCgR1LJ9cc2/HrbICEQUAkoExW5+vC9u6O+7yrpZFZ3QXwm3QBUBJYLKvwVFHMv74qpia7qeyrpZFR3TG8YGLUNAiaB2xy4K8KT2TDvZtfMY3hfXsptiZBirf7B+1igfedAxymd5+CGgRlDHbgrwoPa7meS8PxHvixvcm471s1hHi/W0WFeLgDRkyFNuDSuGBQJqBM3KIrvmOY129MOOf7wvbvDuN7wk1tNiXS0C0pAFrwVcU7AQUCOo8JqZlKXFCNle1P05yMr74gbr9nE9kY6AGkE17wniefKi6ZtX8r64fj4tWP1j5dpaq+37edlcTAEBNYJqntNuMA7lfXEVUPaggvWzWEeL9bRYV4uANGTI81BUKQs2YAs2YRsBaciQp2SElcxFwAdragSFB9VmboUHdcS8L64PKBuowrNh/axBNiEPOkb53uQoCxtGesiDjlE+y0OPgBpBNQ+a5fCgvC+ueTdNZd2sio5Ri1TKqugY2We59QioEVSbxeV9cc2/GSrrZlV0jFqmUlZFx8g+y61HQImgvC+u9TeCa2AE3CGgRFDeF9cddO5lvkhV1s2q6BjVqVJWRcfIPsutR0CFoLwvrkX3QWXdrIqOUfNUyqroGNlnufUIeCQo74tr7Q3A6h+snzWqBXnQMcr3JkdZ2DDSQx50jPJZHnoEPBKU98W1/gZh/SzW0WI9LdbVIiANGfICbQFswBZswjYC0pAhL1D7XN5aBDwS1Nqq2bpEAF4M62mxrhYBachkfqAxbMEmbCMgDVmgdnNb+WC1p3z58nMrVKhQPRj1MUGDgTLXEWkIDNKGf8kaUT+ymqhM0Eh7dPh6gonAK1YT1SNBeV/cYN5rriuMEbCMqB4JyvvihvEjw00PBQKmE9UjQR1XmBv2xXU0JXyjunXrUjiF8EU6V7TcNKKqEJRq1IjBVTNRgQIHRkAdgYCJqkTQ/6xvRe9PrUc1Epio6veGNRkBHQG/iZpHN+EpkWWnHt3i6D/ft6T3363LRPWEFecxAsYI+ExUJYJmZWZSdsiiZ7pUpI1rm9N779ShhOrsUY3uxYEDByhCgrgOo+tkuV8IKBNViaCkedDskEXZsZ16aETdtKYZvTcFRC2KVvIYFShwiFoE0t0bqAAACWZJREFUtq5vQX16xvty/V6JqkRQu9jmJIuyNw7TYqfz7k+Xp40rH6f3Jj9MCdWYqL7cHdaNLAQqxRWkxAkP0n+/a059esT5cnGGRFUiKNntuucUHtTNefenK2hEfYzem5STqPHx8faaNWva69SpE/TgC0KsG74IBPvZMkTK0dOsHFeIEsdrRF3XjPp0D4yoSgTN0jymaoCXJd4Y1/AeckbkIuDKEXDBDmfm/yWTEkGNvKaQO94aK1alUvtuO2nM279Q8skbaJL4Q++UlBRbUlKS7eDBg0EPaASHyEcg2M+WIaIOLpw9e5MmTPkftXxqBy1dcd5Q3U3GXJvNlpCWljY4NTX1BPKVCKqPQTVPKt4KiB1h+WqNmN130ZiJGjFP3YBNQUytkof470kBB4doQeDMmRs0HsTsHDgxJWZKBHX2lJSVRaS9KVasTqMne/5Er0/6HyUzMSWeHEcxAq267aIvv031BYF/eEzXwkoEzXL6Drp8TRq176URM/EoJZ9mj+kKKJ8zAgoIeCWmtKFEUHjMb9ZepA59f6Y3piTRidM3UZ67skDB72BtwRs3blCbNm2oYMGCIkybNs3aCtm6CgLKxJTGlAja4bn/ozf+zcSUoHHMCPiIgM/ElPaVCHriDHtMCRjHjIAPCPhNTFmHCkG5KyvR4pgRUEMgYGLKajwSVPvI+iJ/LiHC+E2O5QYOHEgbN26kihUrirFdlSpVaNmyZRJPOnbsGHXt2pViYmJEPsqVLFmSsAct8nRFR8LVdnp6Oo0bN47i4uJEedjp3bs3nT592lEiZyT1y5YtK/QRozzkOTX/eXbnzh1auXIlPfbYY1S4cGFRHm1F+9211XVcu27dOtq5cyc1a9ZMlMW1tmrVik6cOCEqu337Ns2YMYPQJuThmnAOuVAI2cGyik0jpmyhR4Lyd0wJ09/xjh07qH///nTlyhUhvHjxIuXJkw3jqlWrqH79+oR/6YeHXyhoh5s3bxL+i1iLFi1o7969msT9L7bErFevHk2fPp0uX74slGAHJGratCkdOnRIyOTh3LlzBDn0//jjDyFGjHOQRhJFZLgctBcvNW/enEB+tCkLn880HbQV7cfeue+++y6hfk3s9nfq1KnUunVr2rNnj56/a9cu8YI6fPgwDRgwgMaOHUtoExRwTTgfM2YM3b17F6JICaYTUwKTRyY4VkMApJAPHEo0aNCA8KDj4Zs8eTLhQS9UqBCtXr2abt26JUhVrVo1qIoHdf78+aT1TMS56+HkyZOUmur+OxrqXLx4sV4EXmj48OGEMrrQKQE7ly5dcpL8nYQnHDRoEO3fv588/UycOJHmzJljqAJiu8tEm9q2bSu8s7t8vKyg4y4vzGSWEVPiwASVSPgQw2vhAQNJtm/fTqVKlSJ4v6NHjwor3bp1E57FZrNRQkKC6N6KDO1w9uxZgpfSkm5/a9euLTwSSLR161YqU6aMrnfkyBGCHAJ4qM2bNyMpQseOHUX3Gm1C9xRtFBluDvCQW7Zs0XNefvllgkfFCwXeEG2QmbNnzya0WZ67xq+//rroTWi9LdHVlfl4oVSuXFm/lg8++IBsNpvIvnbtGp06dUqkw/Qwz+ayJM+q62CC+oisdmNo9OjRVL58+RwlQRCQAwFeEnpQgLfMzMxE0msoVqwYYdf3hx56iPLmzUuNGzemfv36uS2HF0JGRobIq1q1qhjrVapUSZwjnjVrFsGeEDgd0LX89ttvdQnGm++//z6VKFFCEAh1f/HFF/qLAcRzfhHoBbUEurfAAuPX4sWLk/M/YsL1z5w5k2AP19KhQweqUKGCVir8f7WX2StaDyV7oG3x5UQeQS0GDBMeDzzwgGEtIGNSUhLNmzePevToIbzrpEmTDPWdM2Db2WMiD5NEiF0DPKiUYdzr+sKIj48X5JA6Mr569arodsvzTp06Uf78+eWpiFEWLwdxoh327dunHf/5W716dTE5JHPQfue0J5ykHseeEWCCesbnH7nwBgiuGSDmokWLqFy5cmJ7zVdffZXWrl3rsTvragMzqAUKFHAVez3Ply+f8H7OikWKFBEzwc4ypDFGhhdFGqFo0aKIcgTYg1eUQqOJIlyr1HGNgRGCq5zPfUMgj2/qrI3uIx5+VyS+/vprGjp0KMnPG/BKnTt3JpAWZHXVD/Qc9qUNjGmdSQc5ZOieIu0cUM65/devX3fOFmnYQnlxoh1QRov4NwQIMEFNAB0P85IlS3RLffv2pV9//ZW+/PJL6tWrF8Ez6pkmJWrVqqVbwsSONibSz5E4q01GYdMypJ0DPCO6sFIGL+/qIVNSUmj37t1ShfDpRz/hRFARYIKaADcmguB1pKmWLVvqYzPkHT9+XGaZFjdq1Ijwvz5hEJ5yyJAhBFKiPsz24hskZlKR7xzuvfdeevrpp3URJoxGjRpFGJvKsn369CH5iQbdWCw+0At4SnCe6QgwQU2A1HXMtmDBAvHZAp4JnxcwKyqrgbd1JrOU+xpjIUHPnj31YvgkA6+Kb7ANGzbMMRGkKzkSXbp0oSeeeMJxRoRZZ0wyuSuLzyjo1uvKnAgqAkxQE+CGVxo2bJg+G4rVNFicgBlYfIZwrkKboid8B3SW+ZPGuPCtt94iENVdeXxiad++vbssio2NpY8//tiwrCw0ZcoUevHFF+UpxyFAgAlqEuhYxoc1uvBe0iQ+O2BpG7qe7dq1E2KMTTds2CDSgR7g9TZt2kQjR47Uv3mCuPgeiQUUnhYroOwPP/xAS5cuJXymkcsVMUZFeawyGjFihPgeG2g7ubz/CDBBFbADAbAAAQGEcJ4FdS7epEkT2rZtG0EPAQvcJ0yYIL6FYj0tZAiDBw/Wi3mz7S0fhEpMTCSsCYZtzCJjwgrfKJ3LIq1X6kiAzOjuYn0xut4ojzXGKI/uskNNj3DduH7oIbjaxGIEyBGSk5PJ+Zsu0pAhDwG6umFOGCKgTFBDC5zBCDACliHABLUMWjbMCASOABM0cAzZAiNgGQJMUMugZcOMQOAIMEEDx9ByC1xB9CLABI3ee89XHgYIMEHD4CZxE6MXASZo9N57vvIwQCAqCFq3bl3xN5ocRxYOweBXqOuICoKGGmSunxHwF4GIJujBEPxPUq6T/w+sv2R0Vy6iCeruglnGCIQTAkzQcLpb3NaoQyCaCRp1N5svOPwQYIKG3z3jFkcRAkzQKLrZfKnhhwATNPzuGbc4ihD4fwAAAP//bHoTKwAAAAZJREFUAwAV/8EuYQoT7gAAAABJRU5ErkJggg==",

    jsonDocument: [],

    docString: "<b>randomDouble(min, max)</b> - HwRaspiZero.Random.randomDouble<br/>Returns pseudo random real number in range min..max.<ul><li><i>min</i> - Lowest value.</li><li><i>max</i> - Highest value.</li><li><i>result</i> (output) - Random number.</li></ul><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["min", "max"],
    raspiOptionalInputs: [],
    raspiOutput: "result",
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "(({min}) + (({max}) - ({min})) * (rand() / (RAND_MAX + 1.0)))", "requires": []}],
    raspiPythonTemplates: [{"code": "random.uniform({min}, {max})", "requires": []}],
    raspiCppImports: ["#include <cstdlib>", "#include <ctime>"],
    raspiPythonImports: ["import random"],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
