function _dataLayer() {
    createDomEvent = (domEvent, domElement) => {
        const event = document.createEvent('Event');
        event.initEvent(domEvent, true, true);
        if (domElement.length && (domElement.length > 0)) {
            domElement[0].dispatchEvent(event);
        }
        else {
            domElement.dispatchEvent(event);
        }
    }

    //Analytics Error Handler
    analyticsErrorHandler = (errorMsg, rootElement) => { 
        window.digitalData.event = window.digitalData.event || [];
        window.digitalData.event.push({
            "primaryCategory":"intrapage error", 
            "eventInfo":{ 
                "eventName": errorMsg
            }  
        });
        createDomEvent("aa-intrapage-error", rootElement);
    }
    
    // Add data layer event
    addAnalyticsEvent = (primaryCategory, eventName, eventAction, eventLabel) => { 
        window.digitalData.event = window.digitalData.event || [];
        window.digitalData.event.push({
            "primaryCategory": primaryCategory, 
            "eventInfo":{ 
                "eventName": eventName,
                "eventAction": eventAction,
                "eventLabel": eventLabel
            }  
        });
        createDomEvent(eventName, document.body);
    }

    // Track virtual page views
    addVirtualPageView = (pageName, productName) => { 
        window.digitalData.page.pageName = pageName;
        if (productName != null) {
            window.digitalData.product.prodName = productName;
        }
        createDomEvent('aa-page-view', document.body);
    }
    
    // Track Search Results
    trackSearchResults = (searchTerm, numResults, pagination) => {
        if (!digitalData.search) {
            digitalData.search = {};
        }
        digitalData.search.searchTerm = searchTerm;
        digitalData.search.numResults = numResults;
        digitalData.search.pagination = pagination;
        createDomEvent('aa-search-results', document.body);
    }

    return { createDomEvent, analyticsErrorHandler, addAnalyticsEvent, addVirtualPageView, trackSearchResults };

};

$(function () {
    const ACCORDION_CLASS = '.accordion';
    const ACCORDION_CMP_CLASS = '.cmp-accordion';
    const ACCORDION_ITEM_CLASS = '.cmp-accordion__item';
    const ACCORDION_PANEL_CLASS = '.cmp-accordion__panel';
    const ACCORDION_PANEL_EXPANDED_CLASS = '.cmp-accordion__panel--expanded';
    const ACCORDION_PANEL_COLLAPSED_CLASS = 'cmp-accordion__panel--hidden';
    const ACCORDION_BUTTON_CLASS = '.cmp-accordion__button';
    const ACCORDION_ANIMATION_DURATION = 300;
    const TAB_CONTENT_CLASS = ".cmp-tabs-content";
    const ACCORDION_SINGLE_EXPANSION_DATA = 'data-cmp-single-expansion-custom';
    const ACCORDION_ITEM_EXPANDED_DATA = 'data-cmp-expanded';
    const ACCORDION_PANEL_EXPANDED_CLASS_PLAIN = 'cmp-accordion__panel--expanded';
    const ACCORDION_PANEL_COLLAPSED_CLASS_PLAIN = 'cmp-accordion__panel--hidden';
    const ACCORDION_BUTTON_EXPANDED_CLASS_PLAIN = 'cmp-accordion__button--expanded';
    // State objects containing accordion item details whether they or expanded (1) / collapsed (-1)
    let state = {};
    let prevState = {};
    let tabHeight = 0;

    // Initialize state objects
    function _init() {
        let $accordionItems = $(ACCORDION_CLASS).find(ACCORDION_ITEM_CLASS);

        /* Looping though all accordion items and setting state */
        $.each($accordionItems, function (index, accordionItem) {
            let $accordionItem = $(accordionItem);
            let $panel = $accordionItem.children(ACCORDION_PANEL_CLASS);
            let panelId = $panel.attr('id');

            if ($panel.hasClass(ACCORDION_PANEL_COLLAPSED_CLASS)) {
                $panel.slideUp(ACCORDION_ANIMATION_DURATION);
                state[panelId] = -1;
            } else {
                $panel.slideDown(ACCORDION_ANIMATION_DURATION);
                state[panelId] = 1;
            }
        });
        prevState = { ...state };
    }
    
    /* Adding display styles through slideUp and slideDown */
    /* Initial hide Accordion panels and removing initial-hide */
    if (!$('.cmp-accordion').hasClass('edit')){
        $(ACCORDION_PANEL_CLASS).slideUp(0, function () {
            $(ACCORDION_CLASS).removeClass('initial-hide');
            $(ACCORDION_PANEL_CLASS).slideUp(0);
            /* Initial display Accordion Expanded panels */
            $(ACCORDION_PANEL_EXPANDED_CLASS).slideDown(0);
            
        });
    }

    function expandAndCollapseAccordion(e) {
        let $accordionItems = $(e.target).closest(ACCORDION_CLASS).children().children(ACCORDION_ITEM_CLASS);

        handleSingleExpansion($(e.target), $accordionItems);

        const $tabContent = $(e.target).closest(TAB_CONTENT_CLASS);
        if ($tabContent && $tabContent.length) {
            tabHeight = $tabContent.outerHeight(true);
        }
        /* 
        Looping though all accordion items and display/hide them with slide animations based on Accordion Core classes

        */
        $.each($accordionItems, function (index, accordionItem) {
            let $accordionItem = $(accordionItem);
            let $panel = $accordionItem.children(ACCORDION_PANEL_CLASS);
            let panelId = $panel.attr('id');
            
            if ($panel.hasClass(ACCORDION_PANEL_COLLAPSED_CLASS)) {
                state[panelId] = -1;
                if (state[panelId] !== prevState[panelId]) {
                    calculateTabHeight($panel, false);
                }
                $panel.slideUp(ACCORDION_ANIMATION_DURATION);
            } else {
                state[panelId] = 1;
                if (state[panelId] !== prevState[panelId]) {
                    calculateTabHeight($panel, true);
                }
                $panel.slideDown(ACCORDION_ANIMATION_DURATION);
            }
        });
        prevState = { ...state };
        slideTab($tabContent, tabHeight);
    }

    function handleSingleExpansion($target, $accordionItems) {
        const $cmpAccordion = $target.closest(ACCORDION_CMP_CLASS);
        const singleExpansion = $cmpAccordion.attr(ACCORDION_SINGLE_EXPANSION_DATA);
        if (singleExpansion !== undefined) {
            const $cmpAccordionItemSelected = $target.closest(ACCORDION_ITEM_CLASS);
            const $cmpAccordionPanelSelected = $cmpAccordionItemSelected.children(ACCORDION_PANEL_CLASS);
            const $cmpAccordionButtonSelected = $cmpAccordionItemSelected.children().children(ACCORDION_BUTTON_CLASS);
            const isItemExpanded = $cmpAccordionPanelSelected.is(ACCORDION_PANEL_EXPANDED_CLASS);

            // Expand selected panel and Collapse other opened panels
            if (isItemExpanded) {
                const $cmpAccordionPanels = $cmpAccordion.children().children(ACCORDION_PANEL_CLASS);
                $cmpAccordionPanels.removeClass(ACCORDION_PANEL_EXPANDED_CLASS_PLAIN);
                $cmpAccordionPanels.addClass(ACCORDION_PANEL_COLLAPSED_CLASS_PLAIN);
                $cmpAccordionPanelSelected.removeClass(ACCORDION_PANEL_COLLAPSED_CLASS_PLAIN);
                $cmpAccordionPanelSelected.addClass(ACCORDION_PANEL_EXPANDED_CLASS_PLAIN);

                $accordionItems.removeAttr(ACCORDION_ITEM_EXPANDED_DATA);
                $cmpAccordionItemSelected.attr(ACCORDION_ITEM_EXPANDED_DATA, '');

                const $cmpAccordionButtons = $cmpAccordion.children().children(ACCORDION_BUTTON_CLASS);
                $cmpAccordionButtons.removeClass(ACCORDION_BUTTON_EXPANDED_CLASS_PLAIN);
                $cmpAccordionButtonSelected.addClass(ACCORDION_BUTTON_EXPANDED_CLASS_PLAIN);

            // Collapse selected panel
            } else {
                $cmpAccordionPanelSelected.addClass(ACCORDION_PANEL_COLLAPSED_CLASS_PLAIN);
                $cmpAccordionPanelSelected.removeClass(ACCORDION_PANEL_EXPANDED_CLASS_PLAIN);
                $cmpAccordionItemSelected.removeAttr(ACCORDION_ITEM_EXPANDED_DATA);
                $cmpAccordionButtonSelected.removeClass(ACCORDION_BUTTON_EXPANDED_CLASS_PLAIN);
            }
        }
    }

    // Calculates tab height based on panel expanded/collapsed
    function calculateTabHeight($panel, isExpanded) {
        const panelHeight = getHiddenPanelHeight($panel);
        if (isExpanded) {
            tabHeight += panelHeight;
        } else {
            tabHeight -= panelHeight;
        }
        return tabHeight;
    }
    
    // Modifies tab height with slide transition
    function slideTab($tabContent, height) {
        if ($tabContent && $tabContent.length) {
            $tabContent.animate({
                    height: height
                },
                {
                    queue: false,
                    duration: ACCORDION_ANIMATION_DURATION
                }
            );
        }
    }

    // Get the exact height of Accordion panel
    function getHiddenPanelHeight($panel) {
        const $panelClone = $panel.clone().show().css({ "height": "auto" }).appendTo($panel.parent());
        const panelHeight = $panelClone.outerHeight(true);
        $panelClone.remove();
        return panelHeight;
    }

    _init();

    /* Accordion Panel expand/collapse listener */
    $('body').on('click', ACCORDION_BUTTON_CLASS, expandAndCollapseAccordion);
    $('body').on('keydown', ACCORDION_BUTTON_CLASS, expandAndCollapseAccordion);

    let dataLayerObj = {};
    dataLayerObj = new _dataLayer();

    let accordionItems = $('.cmp-accordion .cmp-accordion__item');

    accordionItems.click(function(){
        let isAccordionOpen = $(this).attr("data-cmp-expanded") != undefined;
        if(isAccordionOpen){
            dataLayerObj.createDomEvent("aa-accordion-open", $(this).find('button.cmp-accordion__button').get(0));
        }
    });
});

$(document).ready(function() {
    var stickynav = {

        init: function() {
            this._stickyNav();
            this._addClassForRendering();
        },

        _addClassForRendering: function() {
            if ($(".page").hasClass("static-header")) {
                $("header").addClass("header-over-space");
            } else if ($(".page").hasClass("absolute-header")) {
                $("header").addClass("header-over-image");
            }
        },
        _stickyNav: function() {

            var header = document.getElementsByTagName('header')[0];
            var main = document.getElementsByTagName('main')[0];
            if (!main) {
                main = $("#main")[0];
            }


            scrollPos = function() {
                if (header) {
                    var notificatationBannerHeight = $(".notification-banner.text").height() ;
                    var bodyTopPos =
                        header.style.top <
                        (document.body.scrollTop || document.documentElement.scrollTop) - notificatationBannerHeight;
                    header.setAttribute('class', bodyTopPos ? 'sticky' : '');
                    $(header).css("top", "-" + notificatationBannerHeight);
                }

               // var mainClass = main.getAttribute('class').replace('sticky', '');
               // main.setAttribute('class', bodyTopPos ? mainClass + ' sticky' : mainClass);
            }();

            window.onscroll = function() {
                if (header) {
                    var notificatationBannerHeight = $(".notification-banner").outerHeight(true);
                    var bodyTopPos =
                        header.style.top <
                        (document.body.scrollTop || document.documentElement.scrollTop) - notificatationBannerHeight;

                    // header.setAttribute('class', bodyTopPos ? 'sticky' : '');

                    //console.log("notificatationBannerHeight",notificatationBannerHeight);
                    if (bodyTopPos) {
                        $(header).addClass("sticky");
                        if ($(header).hasClass("header-over-space")) {
                            $(header).css("margin-top", "-" + notificatationBannerHeight + "px");
                        } else {
                            $(header).css("margin-top", "-" + $(".notification-banner").outerHeight(true) + "px");
                        }

                    } else {
                        $(header).removeClass("sticky");
                        $(header).css("margin-top", "0");
                    }

                }
                //var mainClass = main.getAttribute('class').replace('sticky', '');
                //main.setAttribute('class', bodyTopPos ? mainClass + ' sticky' : mainClass);
            }
        }

    };

    stickynav.init();
    var firstLoad = true;
    $(".mobile-expand").click(() => {
        if ($(".cmp-header").hasClass("initial") || firstLoad) {
            if (firstLoad) {
                firstLoad = false;
                $(".cmp-header").removeClass("first-load");
            }
            $(".cmp-header").addClass("expanded").removeClass("initial");
        } else if ($(".cmp-header").hasClass("expanded")) {
            $(".cmp-header").removeClass("expanded").addClass("initial");
        }
    });
    //To close popup when clicking outside
    $(".basicpage").on("click", function(e) {
        var $this = $(e.target);
        if (!$this.parent().hasClass("mobile-expand") && $(".cmp-header").hasClass("expanded") && $(".utcourts-megamenu.megamenu").has($this).length <= 0 && !$this.hasClass("mobile-expand") && !$this.hasClass("mob-search")) {
            $(".cmp-header").removeClass("expanded").addClass("initial");
        }
    });



});
$( document ).ready(function() {
	$('a.nav-link.no-follow').on('click', function (event) {
    event.preventDefault();
    let openDropdowns = $('.dropdown-menu.show');
    var sibling = $(this).siblings('.dropdown-menu');
    var parent = $(this).parent();
    $('.nav-item').removeClass('expanded-sub');
    $("a.nav-link[aria-expanded='true']").attr("aria-expanded", "false");

    sibling.removeClass('initial');
    
    let mobileIcon = $(".mobile-expand");
    
    if(!sibling.hasClass('show')){
        parent.addClass('expanded-sub');
        parent.find("a.expand-item[tabindex='-1']").removeAttr("tabindex");
    	sibling.addClass('show');
    	sibling.removeClass('hide');
        $(this).attr("aria-expanded", "true");
    }
    else {
        parent.removeClass('expanded-sub');
        parent.find("a.expand-item").attr("tabindex", "-1");
        $(this).attr("aria-expanded", "false");
    	sibling.removeClass('show');
    	sibling.addClass('hide');
    }
    
    if(!window.getComputedStyle(mobileIcon[0])['none']) {
        $("a.aa-topnav").attr("tabindex", "-1");
        if ($(this).attr("aria-expanded") === "true") {
            parent.find("a.aa-topnav").removeAttr("tabindex");
        }
        if ($(this).attr("aria-expanded")) {
            parent.find(".dropdown-menu a.aa-topnav").removeAttr("aria-expanded");
        }
    }
    
    openDropdowns.removeClass('show');
    openDropdowns.addClass('hide');
});
$('.nav-category').on('click', function (event) {
    event.preventDefault();
    var parent = $(this).parent();

    $(".nav-category > a[aria-expanded='true']").attr("aria-expanded", "false");
    if(!parent.hasClass('expanded-sub')){
        $(".sub-menu-col .sub-dropdown-menu").removeClass('expanded-sub');
        parent.addClass('expanded-sub');
        parent.find("a.aa-topnav").removeAttr("tabindex");
        $(this).find("a").attr("aria-expanded", "true");
        parent.children(".child-node").addClass("show");
    }
    else {
        parent.find("a.aa-topnav").attr("tabindex", "-1");
        parent.removeClass('expanded-sub');
        $(".sub-menu-col .sub-dropdown-menu").children(".child-node").addClass("hide");
        $(this).find("a").attr("aria-expanded", "false");

    }
});
});

function _MapHelper() {

    let markers, curLocMarker;
    let selectedMarkerIndex;
    let locSearchSelImg, locSearchUnselImg, heroMapImg, curLocImg, prefBranchImg;
    let googleMap, bounds, centerPoint, opts, hasPrefBranch;
    let courtTypeColorMapping;
    let positions;
    let infoWindow; 
    _init = function() {
        selectedMarkerIndex = -1;
        hasPrefBranch = false;
        curLocImg = "/etc.clientlibs/sirius/digital-foundation/clientlibs/clientlib-site/resources/images/marker_current_loc@48x.png";
        searchedMarkerSrc = "/etc.clientlibs/sirius/digital-foundation/clientlibs/clientlib-site/resources/images/marker_searched_red.png";
        courtTypeColorMapping = {
            district: "#a31c1c",
            juvenile: "#1f8c3a",
            justice: "#308ec8",
            "administrative-office-of-the-courts": "#8442f5",
            "court-of-appeals": "#f5e342",
            "office-of-guardian-ad-litem": "#FFA833",
            "state-law-library": "#000",
            "supreme-court": "#819EAF",
        }
    }

    loadLocationMap = function(mapContainer, pins, isLocationSearch, isDefaultLoc, zoom ) {
        let points = pins;
        let mapElement = mapContainer;
        centerPoint = new google.maps.LatLng(points[0].lat, points[0].lng);
        const styles= {
            hide: [
              {
                featureType: "poi",
                stylers: [{ visibility: "off" }],
              },
            ],
        };
        opts = {
            zoom: parseInt(zoom),
            center: centerPoint,
            mapTypeId: google.maps.MapTypeId.ROADMAP,
            styles:styles["hide"]
        };
        googleMap = hasPrefBranch ? googleMap : new google.maps.Map(mapElement, opts);
        bounds = new google.maps.LatLngBounds();
        infoWindow = new google.maps.InfoWindow();

        // Triggers, when clicking outside of the marker and insisde the map
        google.maps.event.addListener(googleMap, 'click', function() {
            infoWindow.close();
            resetLastMarker();
        });
        // Triggers, when clicking on the close icon of the infowindow
        google.maps.event.addListener(infoWindow,'closeclick',function(){
            resetLastMarker();
         });
        //adding aria-label to canvas element.
        google.maps.event.addListenerOnce(googleMap , 'tilesloaded' , function(){
            google.maps.event.addListenerOnce(googleMap, 'tilesloaded', function(){
                $(mapElement).find("canvas").attr("aria-label", "map-canvas");
            });
        })

        if (!hasPrefBranch) {
            markers = [];
        }
        if (!isDefaultLoc)
            _addPinToMap(markers, bounds, googleMap, points, isLocationSearch);
        hasPrefBranch = false;
    }

    _addPinToMap = function(markers, bounds, map, pins, isLocationSearch) {
        let coords, marker, icon;
        positions = pins;
        for (let positionIndex in positions) {
            let courtType = positions[positionIndex].courtType;
            let color = courtTypeColorMapping[courtType];
            icon = {
                path: "M27.648-41.399q0-3.816-2.7-6.516t-6.516-2.7-6.516 2.7-2.7 6.516 2.7 6.516 6.516 2.7 6.516-2.7 2.7-6.516zm9.216 0q0 3.924-1.188 6.444l-13.104 27.864q-.576 1.188-1.71 1.872t-2.43.684-2.43-.684-1.674-1.872l-13.14-27.864q-1.188-2.52-1.188-6.444 0-7.632 5.4-13.032t13.032-5.4 13.032 5.4 5.4 13.032z",
                fillColor: color,
                fillOpacity: 1,
                strokeWeight: 0,
                scale: 0.65
            }
            coords = new google.maps.LatLng(positions[positionIndex].lat, positions[positionIndex].lng);
            marker = new google.maps.Marker({
                position: coords,
                map: map,
                icon,
                id: positions[positionIndex].id,
                originalIndex:positions[positionIndex].originalIndex ?? positionIndex,
                title:"Location Marker"
            });
            markers.push(marker);

            if (isLocationSearch) {
                _addListener(marker, positionIndex);
            } else {
                _addLocationListener(marker, positions[positionIndex].pagePath);
            }

            // Fits the map window to the points
            if (positions.length > 1) {
                bounds.extend(coords);
                map.fitBounds(bounds);
            }
        }
    }

    //load the direction map
    loadDirectionMap = function(source, destination, branchAddress) {
        let sourceString = "";
        if(!jQuery.isEmptyObject(source) && source.lat && source.lng) {
            sourceString = source.lat + ',' + source.lng;
        }

        // Replace "#" in the directions address, as it will break the directions redirecting URL path as per the gmap API.
        if(branchAddress.includes("#")){
            branchAddress = branchAddress.replace(/#/g, "");
        }

        let gmapURL = 'https://www.google.com/maps/dir/' + sourceString + '/' + branchAddress + '/@' + destination.lat + ',' + destination.lng;
        window.open(gmapURL);

    }

    _addLocationListener = function(marker, pagePath) {
            marker.addListener('click', function() {
                window.open(pagePath, '_blank');
            });
        }
        /**
         * Location Search component related methods
         */
    selectMarker = function(index, isCloseinfoWindow = false) {
        if(isCloseinfoWindow)
            infoWindow.close();
        resetLastMarker();
        selectedMarkerIndex = index;
        let markerObj = markers[index];
        let position;
        if (markerObj && markerObj["position"])
            position = markerObj["position"];

        let map = markerObj["map"];
        let icon =  markerObj["icon"];
        icon.fillColor = "white";

        let id = markerObj["id"];
        let locationId = markerObj["locationId"];
        let markerProps = { position, map, icon, id, locationId };
        if (markerObj)
            markerObj.setMap(null);
        markers[index] = new google.maps.Marker(markerProps);
        markers[index].setZIndex(google.maps.Marker.MAX_ZINDEX + 1);
        _addListener(markers[index], index);
    }

    resetLastMarker = function() {
        let lastSelMarkerIndex = selectedMarkerIndex;
        if (lastSelMarkerIndex > -1) {
            let markerObj = markers[lastSelMarkerIndex];
            if(markerObj){
                let position;
                if (markerObj["position"])
                    position = markerObj["position"];

                let selectedPos = positions.find(item => item.id === markerObj.id);
                let color = courtTypeColorMapping[selectedPos.courtType];
                let map = markerObj["map"];
                let icon = markerObj["icon"];
                icon.fillColor = color;

                let id = markerObj["id"];
                let locationId = markerObj["locationId"];

                let markerProps = { position, map, icon, id, locationId };
                markerObj.setMap(null);
                markers[lastSelMarkerIndex] = new google.maps.Marker(markerProps);
                markers[lastSelMarkerIndex].setZIndex(1);
                _addListener(markers[lastSelMarkerIndex], lastSelMarkerIndex);
            }
        }
    }

    _addListener = function(marker, index) {
        marker.addListener('click', function() {
            selectMarker(index);
            //let count = Number(index)+1;
            //infoWindow.setContent($(".result."+count).eq(0).html());
            const resultIndex =  marker.originalIndex ?? index;
            infoWindow.setContent(
                $(".result").eq(resultIndex).html()
            );
            infoWindow.open({
                anchor: marker,
                map: googleMap,
            });

            df = df || {};
            df.locObjHelper = df.locObjHelper || new _LocObjHelper();
                locationSearch.selectSearchResult(Number(index));
        });
    }

    emptyMarkers = function() {
        $.each(markers, function(index, marker) {
            marker.setMap(null);
        });
    }

    addCurLocMarker = function(centerCoords, dist) {

        df = df || {};
        df.geolocation = df.geolocation || new _Geolocation();
    df.geolocation.getCurrentLocation().then(
      function (result) {
        curLocCoords = result;
        df.locObjHelper = df.locObjHelper || new _LocObjHelper();
        let curLocDist = df.locObjHelper.findDistance(
          centerCoords,
          curLocCoords
        );
        if (curLocDist <= dist) {
          if (curLocMarker) {
            curLocMarker.setMap(null);
          }
          let coords = new google.maps.LatLng(
            curLocCoords.lat,
            curLocCoords.lng
          );
          let icon = new google.maps.MarkerImage(curLocImg);

          curLocMarker = new google.maps.Marker({
            position: coords,
            map: googleMap,
            icon: icon,
          });
        }
      },
      function () {
        console.log("Geolocation is not enabled in this browser.");
      }
    );
    }

    addSearchedMarker = function(markerProps) {
        let coords = new google.maps.LatLng(markerProps.lat, markerProps.lng);
        let icon = new google.maps.MarkerImage(searchedMarkerSrc);
        searchedMarker = new google.maps.Marker({
            position: coords,
            map: googleMap,
            icon: icon
        });
    }

    centerMap = function(lat, lng,zoom) {
        //let listener = google.maps.event.addListener(googleMap, 'tilesloaded', function() {
            googleMap.setCenter(new google.maps.LatLng(lat, lng));
            googleMap.setZoom(parseInt(zoom));
        //    google.maps.event.removeListener(listener);
        //});
    }

    _init();

    return {
        loadMap: loadLocationMap,
        selectMarker: selectMarker,
        addCurLocMarker: addCurLocMarker,
        addSearchedMarker: addSearchedMarker,
        loadDirectionMap: loadDirectionMap,
        resetLastMarker: resetLastMarker,
        centerMap: centerMap,
        emptyMarkers:emptyMarkers

    }

}
var df;
function _Geolocation() {
    _init = function() {
        df = df || {};
    }

    //get the lat/lng from the address
    getLocationDetails = function(address) {
        var deferred = $.Deferred();
        var geocoder = new google.maps.Geocoder();
        var position = {};
        geocoder.geocode({
            'address': address
        }, function(results, status) {
            if (status == google.maps.GeocoderStatus.OK && results.length > 0) {
                var location = results[0].geometry.location;
                position.lat = location.lat();
                position.lng = location.lng();
                deferred.resolve(position);
            } else {
                deferred.reject(status);
            }
        });
        return deferred.promise();
    }

    //get the current address lat/lng
    getCurrentLocation = function() {
      var deferred = $.Deferred();
      var position = {};
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(function (currentPosition) {
                var currentCoords = currentPosition.coords;
                position.lat = currentCoords.latitude;
                position.lng = currentCoords.longitude;
                deferred.resolve(position);
            }, function () {
                console.log("User denied the request for Geolocation.")
                deferred.reject();
            });
        } else {
        console.log("Geolocation is not supported by this browser.");
        deferred.reject();
        }
        return deferred.promise();
  }    
    _init()

    return {
        getLocationDetails: getLocationDetails,
        getCurrentLocation: getCurrentLocation
    }
}
function _LocSearchHelper(ajaxPath) {
    let URL;
    var df;
    _init = function() {
        URL = ajaxPath + ".locsearch.html";
        df = df || {};
        df.locObjHelper = df.locObjHelper || new _LocObjHelper();
    }

    getNearbyLocations = function(data) {
        // Loc Search Servlet request
        return $.get(URL, data, function(results, textStatus, jqXHR) {
            return results;
        });
    }

    _init();

    return { getNearbyLocations };
}
function _LocObjHelper() {

    var df;
    _init = function() {
        df = df || {};
        df.geolocation = df.geolocation || new _Geolocation();
    }

    findDistance = function(coords1, coords2) {
        let dist = 0;
        let R = 3959;
        let lat1 = _toRadians(coords1.lat);
        let lat2 = _toRadians(coords2.lat);
        let latDiff = _toRadians(coords2.lat - coords1.lat);
        let lngDiff = _toRadians(coords2.lng - coords1.lng);
        let tmp = Math.sin(latDiff / 2) * Math.sin(latDiff / 2) +
            Math.cos(lat1) * Math.cos(lat2) *
            Math.sin(lngDiff / 2) * Math.sin(lngDiff / 2);
        dist = 2 * Math.atan2(Math.sqrt(tmp), Math.sqrt(1 - tmp)) * R;
        return dist;
    }

    _toRadians = function(deg) {
        return deg * (Math.PI / 180);
    }

    _init();

    return { findDistance };
}
$(function () {
    // Modal open event
    $(".modal").on('show.bs.modal', function (e) {
        //For mobile, to modal work fine, it should not have any non static positioned parents
        //So, we are changing the position to static  
        $(e.target).parents(".container").addClass('position-static');
    });

    // Modal close event
    $(".modal").on('hide.bs.modal', function (e) {
        //Removing the position static that is set during the opening of the modal 
        $(e.target).parents(".container").removeClass('position-static');
    });
})
$(function () {
    $('.cmp-teaser .flip-arrow').on('click', function(e) {
        e.preventDefault();
        var $this = $(this);
        if ($this.parent().hasClass('active')) {
            $this.parent().siblings('.flip-card-back').slideUp();
            $this.parent().removeClass('active');
        } else {
            $('.cmp-teaser .flip-card-back').slideUp();
            $('.cmp-teaser .flip-card-front').removeClass('active');
            $this.parent().siblings('.flip-card-back').slideToggle();
            $this.parent().toggleClass('active');
        }
    });
})
$(function () {
    var $anchorNavDocumentFragment = $(document.createDocumentFragment());
    var anchorIDList = [];
    //Excluding anchor from header and footer
    //For Anchor, ID should present and not be empty and href should not present
    $(".basicpage main a[id]:not([id='']):not([href])").each(function() {
        var $this = $(this);
        var $parent = $this.parent();
        var anchorIDValue = $this.attr('id');
        var anchorID = "#"+anchorIDValue;
        var textContent = $parent.text();
        //Ignore anchor from this component
        if ($this.parents('.cmp-anchor-navigation').length <= 0) {
            //For teaser there are two html script that hide and display based on the style system
            //For Expandabletext there are two html script that hide and display based on show more/less
            //So, In order to avoid the same menu created twice for the same anchor, we are filtering this based on the anchor id
            if ($this.parents('.cmp-teaser').length > 0 || $this.parents('.cmp-expandabletext').length > 0 ) {
                if(anchorIDList.includes(anchorID)){
                    return;
                }else {
                    anchorIDList.push(anchorID);
                }
            }
            var $anchor = $("<a href="+ anchorID + " class='page-nav-link aa-inpage-link'"+ ">"
                + textContent + "</a>");
            var $arrowEle = $("<div class=arrow-down>" + "</div>");
            $anchor.attr("aria-label",textContent);
            $anchor.attr("aria-describedby",anchorIDValue);
            var listItem = $("<li class='anchor-wrapper page-nav-wrapper' >" + "</li>");
            listItem.append($anchor);
            listItem.append($arrowEle);
            $anchorNavDocumentFragment.append(listItem);
            
        }
	});
	
    $(".cmp-anchor-navigation .anchor-links-container").prepend($anchorNavDocumentFragment);
    //Display the component after processing all the anchor tags
    $(".cmp-anchor-navigation").removeClass("d-none");

    $('.cmp-anchor-navigation .title').on('click', function(e) {
        var $this = $(this);
        if ($this.parent().hasClass('active')) {
            $this.siblings('.anchor-links-container').slideUp();
            $this.parent().removeClass('active');
        } else {
            $this.siblings('.anchor-links-container').slideDown();
            $this.parent().addClass('active');
        }
    });

    $(".cmp-anchor-navigation a[href^='#']").click(function(){
        scrollToEle($($(this).attr("href")), 2000);
    });

    //On Page load, If the URL has navigation ID, this code will trigger
    let hash = window.location.hash.substr(1);
    if(hash) {
        let $targetNav = $(".basicpage main").find("#"+hash);
        scrollToEle($targetNav, 500);
    }

    function scrollToEle($targetEle, timer) {
        let $header = $(".basicpage header");
        let $notifyBanner = $header.find(".cmp-notificationbanner")
        let topPos = 100;
        if($notifyBanner.length > 0 ) {
            let headerHeigh = $header.outerHeight();
            topPos += headerHeigh;
        }
        $('html, body').animate({scrollTop: $targetEle.offset().top - topPos}, timer);
    }
})
$(document).ready(function() {

    const DOC_EXTENSION = "doc";
    const DOCX_EXTENSION = "docx";

     $(".text a[href^='#']").click(function(){
        $('html, body').animate({scrollTop: $($(this).attr("href")).offset().top - 100}, 2000);
    });
    $(".cmp-teaser a[href^='#']").click(function(){
        $('html, body').animate({scrollTop: $($(this).attr("href")).offset().top - 100}, 2000);
    });

    var formsIds = [];
    //fetch form name from the form ids embedded
    $('.text .utcourts-form-id').each(function() {
         var formId =    $(this).data('reference');
             formId = formId.replace(/[^(0-9)*A-Za-z0-9.]+/g, '');
        formsIds.push(formId);
    });

    //console.log(formsId);

    var formsUrl = $('.utcourts-text-forms-id-url').val();

    if(location.href.indexOf("editor.html") < 0  && formsIds.length > 0){
         $.ajax({
                type : "GET",
                url : formsUrl,
                data: {"forms":formsIds.join()},
                success : function(data,textStatus) {

                  if(data && data.length > 0){
                  var forms = data;

                    for(var i = 0; i < forms.length; i++ ){
                        var form = forms[i];
                        var link = "";

                        $this = $(".text [data-reference='"+form.id+"']");

                        if(form.pdf){
                              link = link + '<a href="'+form.pdf+'"><span class="pdf-icon">PDF Form</span></a>';
                        }
                        if(form.fillable){
                            if(form.pdf){
                                link  = link + " | ";
                            }
                           
                            let fillableFormUrl = form.fillable;
                            let fillableFormExtension = fillableFormUrl.substring(fillableFormUrl.lastIndexOf('.') + 1, fillableFormUrl.length);

                            if(fillableFormExtension === DOC_EXTENSION || fillableFormExtension === DOCX_EXTENSION){
                                link = link +' <a href="'+form.fillable+'"><span class="word-icon">Fillable Form</span></a>'
                            }else{
                                link = link +' <a href="'+form.fillable+'"><span class="word-icon fillable-web-form">Fillable Form</span></a>'
                            }
                        }
                        if(form.guide){
                              if(form.pdf || form.fillable){
                                    link  = link + " | ";
                              }
                              link = link +' <a href="'+form.guide+'"><span class="file-icon">Guided Interview</span></a>'
                        }

                        $this.html(form.name +" "+ link);

                    }
                  }

                },
                error : function(XMLHttpRequest, textStatus, errorThrown) {
                    console.error("error in AJAX call ");
                }
         });
     }


});
$(function () {
    $(".cmp-breadcrumb .ellipsis-dots-child").on("click", function(e) {
        var $this = $(this);
        var $menu = $this.parents(".cmp-breadcrumb").find(".ellipsis-menu");
        if(!$this.hasClass("active")) {
            $this.addClass("active");
            $menu.removeClass("d-none");
        }
        else {
            $this.removeClass("active");
            $menu.addClass("d-none");
        }
    });

    //To close popup when clicking outside
    $(".basicpage").on("click", function(e) {
        var $this = $(e.target);
        if(!$this.hasClass("ellipsis-dots-child") && $this.parents(".ellipsis-menu").length < 1){
            var $ellipsisDotsChild =  $(".cmp-breadcrumb .ellipsis-dots-child");
            if($ellipsisDotsChild.length > 0 && $ellipsisDotsChild.hasClass("active")){
                $ellipsisDotsChild.removeClass("active");
                $(".cmp-breadcrumb .ellipsis-menu").addClass("d-none");
            }
        }
    });
})
$(function () {
    const ACCORDION_SINGLE_EXPANSION_DATA = 'data-cmp-single-expansion-custom';
    const ARIA_EXPANDED = 'aria-expanded';
    const ENTER_KEY_CODE = 13;
    const SPACE_KEY_CODE = 32;
    //To update aria-expanded for single item expansion
    $(".cmp-accordion").each(function() {
        var $this = $(this);
        var singleExpansion = $this.attr(ACCORDION_SINGLE_EXPANSION_DATA);
        if (singleExpansion !== undefined) {
            var $accordionButtons = $this.find(".cmp-accordion__button");
            $accordionButtons.on('click keyup', function(event) {
                if(event.type == 'click' || (event.type == 'keyup' && (event.keyCode == ENTER_KEY_CODE || event.keyCode == SPACE_KEY_CODE))) {
                    var $clickedButton = $(this);
                    var clickedButtonID =  $clickedButton.attr("id");
                    $accordionButtons.each(function() {
                        var $button = $(this);
                        if(clickedButtonID != $button.attr("id")) {
                            $button.attr(ARIA_EXPANDED,false);
                        }
                    });
                }
            });
        }
    });
});
$(function () {
    $('.accord-heading').on('click', function(e) {
        var $this = $(this);
        e.preventDefault();
        if ($(this).parent().hasClass('active')) {
            $(this).siblings('.accord-content').slideUp();
            $(this).parent().removeClass('active');
    
        } else {
            $(this).siblings('.accord-content').slideToggle();
            $(this).parent().toggleClass('active');
    
        }
    });
    $( window ).resize(function() {
        //SideNavigation mobile and desktop re-rendering script to remove inline display css
        $('.cmp-list-container ul' ).each(function( index ) {
           $( this ).attr('style', function(i, style){
	            return style && style.replace(/display[^;]+;?/g, '');
	        });
        });
		//Quick link mobile and desktop re-rendering script to remove inline display css
        $('.quicklinks-popular ul' ).each(function( index ) {
           $( this ).attr('style', function(i, style){
	            return style && style.replace(/display[^;]+;?/g, '');
	        });
        });
		$('.quicklinks-popular' ).each(function( index ) {
           $( this ).removeClass("active");
        });
    });
});

$(function(){

    let search_input = $(".search-input");
    let search_input_mobile = $(".search-input-mobile");
    let mob_search = $(".mob-search");
    let nav_search =$(".nav-search");
    let mobile_expand = $(".mobile-expand");
    let megamenu =$(".megamenu");
    let search_icon = $(".search .search-icon");
    let social_icon = $(".utcourts-social-links");
     
    let searchParam = "zoom_query";
    let searchURL = `${search_input.data('search-url')}`;


    if(searchURL == "undefined"){
        searchURL = '';
    }

    // Modal open event
    search_icon.click(function(event) {
        event.preventDefault();
        $(this).parent().parent('.header-container-wrap').toggleClass('show');
        megamenu.toggle();
        social_icon.toggle();
        search_input.focus();
    })

    search_icon.keydown(function(event) {
        if(event.which == 13){
            event.preventDefault();
            $(this).parent().parent('.header-container-wrap').toggleClass('show');
            megamenu.toggle();
            social_icon.toggle();
            search_input.focus();
        }
    })

    search_input.keydown(function(event){
        if(event.which == 13){
            event.preventDefault();
            if(search_input.val().length > 2)
                window.location = searchURL + '?'+ `${searchParam}`+ '=' +`${search_input.val()}`;
        }
    })
    search_input_mobile.keydown(function(event){
        if(event.which == 13){
            event.preventDefault();
            if(search_input_mobile.val().length > 2)
                window.location = searchURL  + '?'+ `${searchParam}`+ '=' + `${search_input_mobile.val()}`;
        }
    })
    mob_search.click(function(event){
        event.preventDefault();
        mobile_expand.trigger("click");
        nav_search.addClass('order');
    })
    mobile_expand.click(function(event){
        event.preventDefault();
        nav_search.removeClass('order');
    })

})
$(function(){
    $('.cmp-expandabletext .content-wrapper .arrow').on('click', function(e) {
        $(this).parent().toggleClass('active');
        $(this).parent().find(".arrow").focus();
    });
});
$(function () {
  var btn = $('.back-to-top');
  let footer = $("footer.experiencefragment");
  let $quickEscape = $("a.quick-escape");

  $(window).scroll(function() {
    if ($(window).scrollTop() > 300) {
      btn.addClass('show');
      let windosBottomPos = window.innerHeight + window.pageYOffset;
      if($quickEscape.length > 0  && $( window ).width() < 1025 ){
        let quickEscapeHeight = $quickEscape.outerHeight();
        windosBottomPos -= quickEscapeHeight;
         //- 20 is to exclude footertop margin top value
        let height = windosBottomPos - footer.offset().top - 20;
          if (height < 0 ) {
          btn.css("bottom",quickEscapeHeight+30);
        }else 
          btn.css("bottom",height+quickEscapeHeight);
      }
      else {
        //- 20 is to exclude footertop margin top value
        let height = windosBottomPos - footer.offset().top - 20;
        if (height < 0)
          btn.css("bottom",30);
        else
          btn.css("bottom",height);
      }
    }
    else {
      btn.removeClass('show');
    }
  });
  
  btn.on('click', function(e) {
    e.preventDefault();
    $('html, body').animate({scrollTop:0}, '300');
  });
  
  })
SiteSearch = {
    SEARCH_COMP_SELECTOR: ".cmp-search",
    SEARCH_COMP_FORM: ".search-form",
    SEARCH_COMP_INPUT: ".search-input-text",
    SEARCH_RESULTS_PAGE_DATA: "search-results-page",
    SEARCH_TYPE_MAPPING: "search-type-mappping",
    SEARCH_URL_MAPPING: "search-url-mapping",
    SEARCH_COMP_LOCATION_VALUE: "utah-courts-website", //Default value of the location dropdown
    ENTER_KEY_CODE: 13,
    SPLIT_CHAR: ";",
    SPLIT_COMMA: ",",
    SEARCH_INTERNAL: "internal",
    SEARCH_EXTERNAL: "external",
    SEARCH_TEXT_QUERY_PARAM_KEY: "zoom_query",
    SEARCH_CATEGORY_QUERY_PARAM_KEY: "category",

    init: function () {
        SiteSearch.$cmpSearch = $(SiteSearch.SEARCH_COMP_SELECTOR);
        SiteSearch.$cmpSearchForm = $(SiteSearch.SEARCH_COMP_SELECTOR).find(SiteSearch.SEARCH_COMP_FORM);
        SiteSearch.$cmpSearchInput = $(SiteSearch.SEARCH_COMP_SELECTOR).find(SiteSearch.SEARCH_COMP_INPUT);

        SiteSearch.searchResultsPage = SiteSearch.$cmpSearch.data(SiteSearch.SEARCH_RESULTS_PAGE_DATA);
        SiteSearch.searchTypeMapping = SiteSearch.$cmpSearch.data(SiteSearch.SEARCH_TYPE_MAPPING);
        SiteSearch.searchURLMapping = SiteSearch.$cmpSearch.data(SiteSearch.SEARCH_URL_MAPPING);

        SiteSearch.bindEventListeners();
    },
    bindEventListeners: function () {
        SiteSearch.$cmpSearchForm.submit(function(event){
            event.preventDefault();
            let searchText = SiteSearch.$cmpSearchInput.val().trim();
            if (searchText.length > 2) {
                SiteSearch.submitHandler(searchText);
            }
        });  
    },
    submitHandler: function(searchText) {
        let searchType = SiteSearch.findSearchType();
        let searchURL = SiteSearch.findSearchURL();
        window.location.href = SiteSearch.constructURL(searchType, searchURL, searchText);
    },
    constructURL: function(searchType, searchURL, searchText) {
        if(searchType.toLowerCase() === SiteSearch.SEARCH_INTERNAL) {
            searchURL = window.location.origin+SiteSearch.searchResultsPage;
        }else{

            searchURL = searchURL + searchText;
        }

        if(searchURL.startsWith("/")){
             var searchParams = new URLSearchParams();
             searchParams.set(SiteSearch.SEARCH_TEXT_QUERY_PARAM_KEY, searchText);
             searchParams.set(SiteSearch.SEARCH_CATEGORY_QUERY_PARAM_KEY, SiteSearch.SEARCH_COMP_LOCATION_VALUE);

            return (SiteSearch.findSearchURL() + "?"+searchParams.toString());
        }

        let url = new URL(searchURL);
        url.searchParams.set(SiteSearch.SEARCH_TEXT_QUERY_PARAM_KEY, searchText);
        url.searchParams.set(SiteSearch.SEARCH_CATEGORY_QUERY_PARAM_KEY, SiteSearch.SEARCH_COMP_LOCATION_VALUE);

        return url.href;
    },
    findSearchType: function() {
        let searchTypeList = SiteSearch.searchTypeMapping.split(SiteSearch.SPLIT_COMMA);
        let currentTypeMapping = searchTypeList.find(item => { 
            let mapping = item.split(SiteSearch.SPLIT_CHAR); 
            if (mapping[0].toLowerCase() === SiteSearch.SEARCH_COMP_LOCATION_VALUE) {
                return item;
            }
        });
        return currentTypeMapping.split(SiteSearch.SPLIT_CHAR)[1];
    },
    findSearchURL: function() {
        let searchURLList = SiteSearch.searchURLMapping.split(SiteSearch.SPLIT_COMMA);
        let currentURLMapping = searchURLList.find(item => { 
            let mapping = item.split(SiteSearch.SPLIT_CHAR); 
            if (mapping[0].toLowerCase() === SiteSearch.SEARCH_COMP_LOCATION_VALUE) {
                return item;
            }
        });
       return currentURLMapping.split(SiteSearch.SPLIT_CHAR)[1];
    },

  }
  
$( function() {
    let defaultSelectedValue = $(".cmp-search #select-field option:selected").val(); //configured default value of the location dropdown
    SiteSearch.SEARCH_COMP_LOCATION_VALUE = defaultSelectedValue;
    
    //To initialize Jquery UI on the select dropdown
    $(".cmp-search #select-field").selectmenu({
        classes: {"ui-selectmenu-menu": "location-dropdown"},
        change: function(event, ui) {
            SiteSearch.SEARCH_COMP_LOCATION_VALUE = ui.item.value;
        },
        open: function( event, ui ) {

            var selectedValue =$(".ui-selectmenu-text").html();
			var listElements = $("#select-field-menu div.ui-menu-item-wrapper");
            $.each(listElements, function( index, li ) {
                if($(li).html() === selectedValue){
                    $(li).addClass("ui-menu-selected");
                }else{
                     $(li).removeClass("ui-menu-selected");

                }
            });
        }
    });
    $("#select-field-button").attr("aria-label","select-field-button");
    $("#select-field-button").attr("aria-controls","select-field-menu");
    SiteSearch.init();
});

$(document).ready(function() {
    $('.cmp-list_full_heading_gradient').on('click', function() {
         var $this = $(this);
        if ($this.hasClass('active'))
            $(this).removeClass('active');
        else
            $(this).addClass('active');
        $this.closest(".cmp-list-container").find(".cmp-list").toggle();
     });
  });
let notificationBanner = (function() {
    
    function init(compId) {
		const currentTime = new Date().getTime();
		const currentPath = $("#"+compId+" .attrnotificationbanner").attr("data-attr-currentpath")+ ".nocache.html?t=" + currentTime;
		$.ajax({     
			  type : "GET",  
		    	url : currentPath,      
		        success : function(data,textStatus) {  
			 		const parsed = $.parseHTML(data); 
			        result = $(parsed).find(".notification-text").html(); 
					$("#"+compId+" .notification-text").html(result); 
		        },     
		        error : function(XMLHttpRequest, textStatus, errorThrown) {
					console.log("error");
				} 
		  });
    }
	return {init};
})();
$( function() {
    MediatorSearch = {
        MEDIATOR_SEARCH_COMP_SELECTOR: ".cmp-mediator-search",
        SEARCH_RESULT_WRAPPER_SELECTOR: ".search-result-wrapper",
        MEDIATOR_TYPE_SELECTOR: ".mediator-type",
        CURRENT_NODE_PATH: "current-node-path",
        MEDIATOR_TYPE_DATA_ATTR: "mediator-type",
        NO_CACHE: ".nocache.html",
        AREA_OF_EXPERTISE_SELECTOR: "#expertise-dropdown",
        SORT_BY_SELECTOR: "#sort-by-dropdown",
        SORT_ORDER_SELECTOR: "#sort-order-dropdown",
        CATEGORY_QUERY_PARAM: "category",
        MEDIATOR_TYPE_QUERY_PARAM: "level",
        SORT_BY_QUERY_PARAM: "sortBy",
        SORT_ORDER_QUERY_PARAM: "order",
        
        init: function () {
            MediatorSearch.$cmpMediatorSearch = $(MediatorSearch.MEDIATOR_SEARCH_COMP_SELECTOR);
            MediatorSearch.ajaxPath = MediatorSearch.$cmpMediatorSearch.data(MediatorSearch.CURRENT_NODE_PATH)
                + MediatorSearch.NO_CACHE;
            MediatorSearch.$searchResultWrapper = MediatorSearch.$cmpMediatorSearch.find(MediatorSearch.SEARCH_RESULT_WRAPPER_SELECTOR); 
            MediatorSearch.$mediatorTypeFilters = MediatorSearch.$cmpMediatorSearch.find(MediatorSearch.MEDIATOR_TYPE_SELECTOR); 
            MediatorSearch.$expertiseDropdown = MediatorSearch.$cmpMediatorSearch.find(MediatorSearch.AREA_OF_EXPERTISE_SELECTOR); 
            MediatorSearch.$sortByDropdown = MediatorSearch.$cmpMediatorSearch.find(MediatorSearch.SORT_BY_SELECTOR); 
            MediatorSearch.$sortOrder = MediatorSearch.$cmpMediatorSearch.find(MediatorSearch.SORT_ORDER_SELECTOR); 

            MediatorSearch.$queryParamas = [
                MediatorSearch.CATEGORY_QUERY_PARAM,
                MediatorSearch.MEDIATOR_TYPE_QUERY_PARAM,
                MediatorSearch.SORT_BY_QUERY_PARAM,
                MediatorSearch.SORT_ORDER_QUERY_PARAM
            ];

            MediatorSearch.bindEventListeners();
            MediatorSearch.setValuesAfterRefresh();
            MediatorSearch.ajaxPath = MediatorSearch.constructAjaxQueryParams();

            // To get randomized order of search results and to avoid caching, we are making
            // ajax request to the component's nocache with required query parameters
            $.ajax({     
                type : "GET",  
                url : MediatorSearch.ajaxPath,      
                success : function(data,textStatus) {  
                    let parsed = $.parseHTML(data); 
                    let result = $(parsed).find(".search-result").html(); 
                    MediatorSearch.$searchResultWrapper.html(result);  
                },     
                error : function(XMLHttpRequest, textStatus, errorThrown) {
                    console.error("error in AJAX call ");
                } 
            });     
        },
        // To set the default values from the query param after the page refresh
        setValuesAfterRefresh: function () {
            let url = new URL(window.location.href);
            let selectedMediatorType =  url.searchParams.get(MediatorSearch.MEDIATOR_TYPE_QUERY_PARAM);
            if (selectedMediatorType) {
                MediatorSearch.$mediatorTypeFilters.each(function(index,item) {
                    let $item = $(item);
                    if (selectedMediatorType === $item.data(MediatorSearch.MEDIATOR_TYPE_DATA_ATTR)) {
                        $item.addClass("active");  
                        return false;
                    }
                });
            } else {
                MediatorSearch.$mediatorTypeFilters.each(function(index,item) {
                    let $item = $(item);
                    if ("all" === $item.data(MediatorSearch.MEDIATOR_TYPE_DATA_ATTR)) {
                        $item.addClass("active");  
                        return false;
                    }
                });
            }
            let selectedCategory =  url.searchParams.get(MediatorSearch.CATEGORY_QUERY_PARAM);
            if (selectedCategory) {
                MediatorSearch.$expertiseDropdown.val(selectedCategory);
                MediatorSearch.$expertiseDropdown.selectmenu("refresh");
            }
            let selectedSortBy =  url.searchParams.get(MediatorSearch.SORT_BY_QUERY_PARAM);
            if (selectedSortBy) {
                MediatorSearch.$sortByDropdown.val(selectedSortBy);
                MediatorSearch.$sortByDropdown.selectmenu("refresh");
                let selectedSortOrder =  url.searchParams.get(MediatorSearch.SORT_ORDER_QUERY_PARAM);
                if (selectedSortOrder) {
                    MediatorSearch.$sortOrder.val(selectedSortOrder);
                    MediatorSearch.$sortOrder.selectmenu("refresh");
                }
            }else {
                MediatorSearch.$sortOrder.parent().addClass("d-none");
            }
        },
        bindEventListeners: function () {
            $('.cmp-mediator-search .notes .arrow').on('click', function(e) {
                $(this).parent().toggleClass('active');
                $(this).parent().find(".arrow").focus();
            });
            MediatorSearch.bindDropdownChangeListener();
            MediatorSearch.bindMediatorTypeClickListener();
        },
        bindMediatorTypeClickListener: function () {
            MediatorSearch.$mediatorTypeFilters.on('click', function(e) {
                var $this = $(e.target);
                let mediatorType = $this.data(MediatorSearch.MEDIATOR_TYPE_DATA_ATTR);
                MediatorSearch.constructBrowserQueryParams(MediatorSearch.MEDIATOR_TYPE_QUERY_PARAM, mediatorType, true);
            });
        },
        bindDropdownChangeListener: function () {
            MediatorSearch.$expertiseDropdown.selectmenu({
                classes: {"ui-selectmenu-menu": "expertise-dropdown"},
                change: function(event, ui) {
                    MediatorSearch.constructBrowserQueryParams(MediatorSearch.CATEGORY_QUERY_PARAM, ui.item.value, true);
                },
                open: function( event, ui ) {
                    var selectedValue =$(".expertise-category .ui-selectmenu-text").html();
                    var listElements = $("#expertise-dropdown-menu div.ui-menu-item-wrapper");
                    $.each(listElements, function( index, li ) {
                        if ($(li).html() === selectedValue)
                            $(li).addClass("ui-menu-selected");
                        else
                             $(li).removeClass("ui-menu-selected");
                    });
                }
            });
            MediatorSearch.$sortByDropdown.selectmenu({
                classes: {"ui-selectmenu-menu": "sort-by-dropdown"},
                change: function(event, ui) {
                    MediatorSearch.constructBrowserQueryParams(MediatorSearch.SORT_BY_QUERY_PARAM, ui.item.value, false);
                },
                open: function( event, ui ) {
                    var selectedValue =$(".sort-by .ui-selectmenu-text").html();
                    var listElements = $("#sort-by-dropdown-menu div.ui-menu-item-wrapper");
                    $.each(listElements, function( index, li ) {
                        if ($(li).html() === selectedValue)
                            $(li).addClass("ui-menu-selected");
                        else
                             $(li).removeClass("ui-menu-selected");
                    });
                }
            });
            MediatorSearch.$sortOrder.selectmenu({
                classes: {"ui-selectmenu-menu": "sort-order-dropdown"},
                change: function(event, ui) {
                    MediatorSearch.constructBrowserQueryParams(MediatorSearch.SORT_ORDER_QUERY_PARAM, ui.item.value, false);
                },
                open: function( event, ui ) {
                    var selectedValue =$(".sort-order .ui-selectmenu-text").html();
                    var listElements = $("#sort-order-dropdown-menu div.ui-menu-item-wrapper");
                    $.each(listElements, function( index, li ) {
                        if ($(li).html() === selectedValue)
                            $(li).addClass("ui-menu-selected");
                        else
                             $(li).removeClass("ui-menu-selected");
                    });
                }
            });
        },
        // To construct browser query params based on various user actions
        constructBrowserQueryParams: function (key, value, removeAllPreviousParams) {
            let url = new URL(window.location.href);
            if (removeAllPreviousParams) {
                url.searchParams.delete(MediatorSearch.CATEGORY_QUERY_PARAM);
                url.searchParams.delete(MediatorSearch.MEDIATOR_TYPE_QUERY_PARAM);
                url.searchParams.delete(MediatorSearch.SORT_BY_QUERY_PARAM);
                url.searchParams.delete(MediatorSearch.SORT_ORDER_QUERY_PARAM);
            }
            if (key === MediatorSearch.SORT_BY_QUERY_PARAM) {
                url.searchParams.delete(MediatorSearch.SORT_BY_QUERY_PARAM);
                url.searchParams.delete(MediatorSearch.SORT_ORDER_QUERY_PARAM);
            }
            if (key === MediatorSearch.SORT_ORDER_QUERY_PARAM && value === "asc") {
                url.searchParams.delete(MediatorSearch.SORT_ORDER_QUERY_PARAM);
            }
            //else if(!(key === MediatorSearch.MEDIATOR_TYPE_QUERY_PARAM && value === "all") && value){
            else if (value.toLowerCase() !==  "all") {
                url.searchParams.set(key, value);
            }
          window.location.href = url.href;
        },

        // To construct query params for the ajax calll based on browser query params
        constructAjaxQueryParams: function () {
            let urlQueryParam = new URLSearchParams(window.location.search);
            let ajaxURL = new URL(window.location.origin+MediatorSearch.ajaxPath);
            MediatorSearch.$queryParamas.forEach(param => {
                if(urlQueryParam.has(param)) {
                    ajaxURL.searchParams.set(param,urlQueryParam.get(param));
                }
            });
            return ajaxURL.pathname+ajaxURL.search;
        }
    }
});

$( function() {
    if ( $(MediatorSearch.MEDIATOR_SEARCH_COMP_SELECTOR).length > 0 && 
        $(MediatorSearch.MEDIATOR_SEARCH_COMP_SELECTOR).find(".list-view").length > 0) {
            MediatorSearch.init();
    }
});
$(function() {
    $.expr[":"].external = function(a) {
        var linkHref = a.hostname;
        var domainHref = window.location.hostname;
        var exception_link = $("#speedbumpExceptionLink").val();
        if(typeof exception_link !== 'undefined') {
            var exception_array = exception_link.split(',');
        }
       return !a.href.match(/^mailto\:/) && !a.href.match(/^tel\:/) && linkHref !== domainHref && jQuery.inArray(linkHref, exception_array) == -1 && !(a.href === "" || a.href === "#" || a.href.toUpperCase() === "javaScript:void(0)".toUpperCase() || a.href.toUpperCase() === "javaScript:void(0);".toUpperCase());
	};

	$("a:external").addClass("ext_link");
    $('a.ext_link').click(function() {
        $(".btn-modal.btn-continue").unbind("click");
        $('a:external').attr('data-toggle', 'modal');
        $('a:external').attr('data-target', '#speedbump');
        var url = $(this).attr('href');

        $('.btn-modal.btn-continue').click(function(event) {
            event.preventDefault();
            $('#speedbump').modal('hide'); 
            window.open(url);
        });
        $('.btn-modal.btn-close').click(function() {
            $('#speedbump').modal('hide');
            $('.btn-modal.btn-close').off();
        });
    });
});
$(document).ready(function() {
    let $backToTop = $(".back-to-top");
    let $quickEscapeCmp = $("a.quick-escape");
    updateBackToTopPos();
    function updateBackToTopPos() {
        if($quickEscapeCmp.length>0){
            let quickEscapeHeight = $quickEscapeCmp.outerHeight();
            quickEscapeHeight += 10;
            if($( window ).width()<1025){
                $backToTop.css("bottom",quickEscapeHeight+'px');
                $backToTop.css("right","");
            }else{
                $backToTop.css("right","270px");
            }
        }
    }
    $( window ).resize(function() {
        updateBackToTopPos();
      });
});

StaffSearch = {
    SEARCH_COMP_SELECTOR: ".cmp-staff-search",
    SEARCH_COMP_FORM: ".search-form",
    SEARCH_COMP_INPUT: ".search-input-text",
    SEARCH_TEXT_QUERY_PARAM_KEY: "searchText",
    CURRENT_NODE_PATH: "current-node-path",
    SEARCH_RESULTS_PAGE_DATA: "search-results-page",
    UNPUBLISHED_EMAIL_DATA: "unpublished-email",
    STAFF_TABLE_SELECTOR: ".staff-list",
    STAFF_TABLE_ROWS: ".staff-detail-row",
    AJAX_SUFFIX: ".staffsearch.json",
    init: function () {
        StaffSearch.$cmpSearch = $(StaffSearch.SEARCH_COMP_SELECTOR);
        StaffSearch.$cmpSearchForm = $(StaffSearch.SEARCH_COMP_SELECTOR).find(StaffSearch.SEARCH_COMP_FORM);
        StaffSearch.$cmpSearchInput = $(StaffSearch.SEARCH_COMP_SELECTOR).find(StaffSearch.SEARCH_COMP_INPUT);
        StaffSearch.searchResultsPage = StaffSearch.$cmpSearch.data(StaffSearch.SEARCH_RESULTS_PAGE_DATA);
        StaffSearch.unpublishedEmailValue = StaffSearch.$cmpSearch.data(StaffSearch.UNPUBLISHED_EMAIL_DATA);

        StaffSearch.ajaxPath = StaffSearch.$cmpSearch.data(StaffSearch.CURRENT_NODE_PATH) + StaffSearch.AJAX_SUFFIX;
        StaffSearch.$staffTable = $(StaffSearch.SEARCH_COMP_SELECTOR).find(StaffSearch.STAFF_TABLE_SELECTOR);
        StaffSearch.$loader = $(StaffSearch.SEARCH_COMP_SELECTOR).find(".staff-search-loader");
        StaffSearch.bindEventListeners();
    },
    analyticsHandler: function (search, elementRef) {
    	window.digitalData.search = search;
	    dataLayerObj = new _dataLayer();
        dataLayerObj.createDomEvent("aa-location-search-filter", elementRef);
    },
    
    bindEventListeners: function () {
        StaffSearch.$cmpSearchForm.submit(function(event){
            event.preventDefault();
            let searchText = StaffSearch.$cmpSearchInput.val().trim();
            if (searchText.length > 0) {
                $(StaffSearch.SEARCH_COMP_SELECTOR).find(StaffSearch.STAFF_TABLE_ROWS).remove();
                StaffSearch.submitHandler(searchText);
            }
        });

        try{
            var searchParams = new URLSearchParams(location.search);

            if(searchParams){
                var searchText = searchParams.get("zoom_query");
                if(searchText != null && searchText.length > 0){
                    StaffSearch.submitHandler(encodeURIComponent(searchText));
                }
            }
        }catch(err){
            console.log(err);
        }
    },
    submitHandler: function(searchText) {
        StaffSearch.$loader.removeClass("hide");
        let search = {
            "searchType": 'courts-locations', 
            "searchText": searchText, 
        }

        $.ajax({     
            type : "GET",  
            url : StaffSearch.ajaxPath + "?searchText="+searchText,
            success : function(res,textStatus) {
                var parsedRes = {};
                try{
                    parsedRes = JSON.parse(res);
                }catch(err){
                    parsedRes = res;
                }
                try{
                    if((typeof parsedRes === 'object') && 'message' in parsedRes && parsedRes['message'].toLowerCase() === 'success') {
                        let data = parsedRes['data'];
                        StaffSearch.$cmpSearch.find('.search-results-lable, .staff-table-container').show();
                        StaffSearch.loadDataTable(data);
                        StaffSearch.$cmpSearch.find('.no-search-results').hide();
                        search['numberOfResults'] = data.length;
                    }
                    else {
                        StaffSearch.$cmpSearch.find('.search-results-lable, .staff-table-container').hide();
                        StaffSearch.$cmpSearch.find('.no-search-results').show();
                        search['numberOfResults'] = "zero";
                    }
                    StaffSearch.$loader.addClass("hide");
                    StaffSearch.analyticsHandler(search,  StaffSearch.$cmpSearch[0]);
                    StaffSearch.$cmpSearch.find('.search-results-wrapper').removeClass("show");
                }catch(err){
                        console.log(err);
                        StaffSearch.$loader.addClass("hide");
                }
            },     
            error : function(XMLHttpRequest, textStatus, errorThrown) {
                console.error("error in AJAX call ");
                search['numberOfResults'] = "zero";
                StaffSearch.$loader.addClass("hide");
                StaffSearch.analyticsHandler(search,  StaffSearch.$cmpSearch[0]);
            }
        }); 
    },
    loadDataTable: function (data) {
                  let table = StaffSearch.$staffTable.DataTable({
                      responsive: true,
                      "data":  data,
                       destroy: true,
                      paging: false,
                      select: "single",
                      "searching": false,
                      info: false,
                      "columns": [
                          {
                          "className": 'details-control',
                          "orderable": false,
                          "data": "subStaff",
                          "defaultContent": '',
                          "render": function(data, type) {
                            if (data && data.length) {
                              return '<i class="fa fa-plus-square"></i>';
                            }
                          },
                          width: "15px"
                        },
                        {
                          "data": 'name[, ]',
                          "render": function(data, type, row) {
                              return row.lastName+", "+row.firstName;
                               if(row.firstName && row.firstName.length > 0)
                                  return row.lastName+", "+row.firstName;
                               else
                                  return row.lastName;
                            }
                        },
                        {
                            "data": 'position'
                        },
                        {
                          "data": 'email',
                          "render": function(data, type) {
                              let email = '';
                              if(data) {
                                  for (let i = 0; i < data.length; i++) {
                                      if(email)
                                         email += ", <a href=mailto:"+data[i]+">"+data[i]+"</a>"
                                      else
                                         email += "<a href=mailto:"+data[i]+">"+data[i]+"</a>"
                                  }
                              }
                              if(!email)
                                  email = 'Unpublished';
                              return email;
                            }
                        },
                        {
                          "data": 'phone',
                             "render": function(data, type) {
                              let phone = '';
                              if(data) {
                                  for (let i = 0; i < data.length; i++) {
                                      if(phone)
                                         phone += ', <a href="tel:'+data[i]+'">'+data[i]+'</a>'
                                      else
                                         phone += '<a href="tel:'+data[i]+'">'+data[i]+'</a>'
                                  }
                              }
                              return phone;
                            }
                        },
                        {
                        "data": 'courtLocationDetails',
                          "render": function(data, type, row) {
                                if(data){
                                  if(data.districtLabel)
                                    return data.districtLabel+"/"+data.courtTypeLabel;
                                  else
                                     return data.courtTypeLabel
                                }
                                return "";
                            }
                        },
                        {
                            "data": 'courtLocationDetails',
                            "render": function(data, type, row) {
                                if(data){
                                    return "<a href='"+StaffSearch.searchResultsPage+"?id="+data.id+"'>"+data.city+"</a>";
                              }
                              return "";
                            }
                        }
                         
                      ],
                      "order": [
                          [1, 'asc']
                      ]
                   });

                   //To construct subordinate rows
                   table.rows().every( function () {
                      let node = this.node();
                      let rowClass = $(node).attr('class');
                      let row = table.row(node);
                      let subordinates = row.data().subStaff;
                      if (subordinates && subordinates.length) {
                          row.child(StaffSearch.format(subordinates, row.data()));
                          $(row.child()).addClass(rowClass);
                      }
                    });

                     //To update subordinate rows class on sorting to match with the parent row to maintain background color
                    table.on( 'order.dt', function () {
                      table.rows().every( function () {
                          let node = this.node();
                          let rowClassList = $(node).attr('class').split(' ');
                          let rowClass = '';
                          for (let i = 0; i < rowClassList.length; i++) {
                              if (rowClassList[i] == 'odd' || rowClassList[i] == 'even') {
                                  rowClass = rowClassList[i];
                                  break;
                              }
                          }
                          let row = table.row(node);
                          let subordinates = row.data().subStaff;
                      if (subordinates && subordinates.length) {
                        $(row.child()).removeClass().addClass(rowClass);
                      }
                      });

                    } );

                      // Add event listener for opening and closing details
                  StaffSearch.$staffTable.on('click.staffDetails', 'td.details-control', function() {
                      let tr = $(this).closest('tr');
                      let row = table.row(tr);

                      if (row.child.isShown()) {
                      // This row is already open - close it
                      row.child.hide();
                      $(this).html('<i class="fa fa-plus-square"></i>');
                      } else {
                      // Open this row
                      row.child.show();
                      $(this).html('<i class="fa fa-minus-square"></i>');
                      }
                  });
              },
              format: function(subordinates, parent) {
                  let tr = "";
                  for (let index = 0; index < subordinates.length; index++) {
                      tr = tr +
                          '<tr role="row">' +
                          '<td>' + subordinates[index].lastName+", "+subordinates[index].firstName + '</td>';
                        tr = tr +
                            '<td>' + subordinates[index].position + '</td>';

                      let emailArray = subordinates[index].email;
                      let email = '';
                      if(emailArray) {
                          for (let i = 0; i < emailArray.length; i++) {
                              if(email)
                              email += ", <a href=mailto:"+emailArray[i]+">"+emailArray[i]+"</a>";
                              else
                                  email += "<a href=mailto:"+emailArray[i]+">"+emailArray[i]+"</a>";
                          }
                      }

                      if(!email)
                          email = 'Unpublished';
                      tr = tr +
                          '<td>' + email + '</td>';
                          
                      let phoneArray = subordinates[index].phone;
                      let phone = '';
                      if(phoneArray) {
                          for (let i = 0; i < phoneArray.length; i++) {
                              if(phone)
                              phone += ', <a href="tel:'+phoneArray[i]+'">'+phoneArray[i]+'</a>';
                              else
                              phone += '<a href="tel:'+phoneArray[i]+'">'+phoneArray[i]+'</a>';
                          }
                      }
                      tr = tr +
                          '<td>' + phone + '</td>' ;
                          
                      //district Court/Type
                      if(parent.courtLocationDetails.districtLabel){
                        tr = tr +'<td>' +parent.courtLocationDetails.districtLabel+"/"+parent.courtLocationDetails.courtTypeLabel+ '</td>';
                      }else{
                        tr = tr +'<td>' +parent.courtLocationDetails.courtTypeLabel+ '</td>';
                      }

                      //Location
                       tr = tr +'<td>' + "<a href='"+StaffSearch.searchResultsPage+"?id="+parent.courtLocationDetails.id+"'>"+parent.courtLocationDetails.city+"</a>" + '</td>' ;

                      '</tr>';
                  }
                  return '<table cellpadding="5" cellspacing="0" border="0">' +
                    tr +

                    '</table>';
                }

  }
  
$( function() {
    if ( $(StaffSearch.SEARCH_COMP_SELECTOR).length > 0 ) {
        StaffSearch.init();
    }
});

let locationSearch = (function () {
    let $locationSearchWrapper, $map, $rightPane, $searchIcon, $searchForm, $searchInput, $locErrorMsg, $mileAwayValue, $courtTypeDesc, $courtTypeIcon;
    let $filterCbxsContainer, $showLocation;
    let $searchResultViewOptionsContainer, $searchResultViewOptions;
    let $searchResultsContainer, $searchResults, $searchResDirection;
    let points, markerSrc, selMarkerSrc;
    let selectedMapPoints;
    let lat, lng, myBranch;
    let defaultLatitude, defaultLongitude, mapZoom;
    
    let isSearchMarkerEnabled;
    const ENTER_KEY = 13;
    let df;
    let queryParams, $districtOptionList;
    let $countyOptionsWrapper, $cityOptionsWrapper;
    let $countyFilter, $cityFilter;
    let $filterCount, $clearAll;
    let $resultsLabel;
    const courtType = 'courtType', district = 'district', county = 'county', city = 'city';
    const checked = 'checked', active = 'active';
    const courtsLocations = 'courts-locations';
    window.digitalData = window.digitalData || {}; 
    const analyticsHandler = (search, elementRef) => {
    	window.digitalData.search = search;
	    dataLayerObj = new _dataLayer();
        dataLayerObj.createDomEvent("aa-location-search-filter", elementRef);
    }
    
    function _init(defaultLat, defaultLng, zoom) {
        defaultLatitude = defaultLat;
        defaultLongitude = defaultLng;
        mapZoom = zoom;
        $locationSearchWrapper = $(".cmp-location-search");
        df = df || {};
        df.mapHelper = df.mapHelper || new _MapHelper();
        df.geolocation = df.geolocation || new _Geolocation();
        df.locSearchHelper = df.locSearchHelper || new _LocSearchHelper($locationSearchWrapper.data("ajax-path"));
        df.locObjHelper = df.locObjHelper || new _LocObjHelper();
       
        $map = $("#locationSearchMap");
        $rightPane = $locationSearchWrapper.find(".right-pane");
        $searchIcon = $locationSearchWrapper.find(".search-icon");
        $searchForm = $locationSearchWrapper.find(".search-form");
        $searchInput = $locationSearchWrapper.find(".search-location");
        $locErrorMsg = $locationSearchWrapper.find(".location-error-msg");
        $courtTypeDesc = $locationSearchWrapper.find(".court-type-desc");
        $filterCbxsContainer = $locationSearchWrapper.find(".filters");
        $showLocation = $filterCbxsContainer.find(".location-option");
        $courtTypeIcon = $filterCbxsContainer.find(".location-options__checkbox .icon");
        $searchResultViewOptionsContainer = $locationSearchWrapper.find(".search-options");
        $searchResultViewOptions = $searchResultViewOptionsContainer.find(".option");
        $searchResultsContainer = $locationSearchWrapper.find(".search-results");
        $filterCount = $locationSearchWrapper.find(".filter-count");
        $clearAll = $locationSearchWrapper.find(".clear-all");
        $showAllMarker = $locationSearchWrapper.find(".show-all-pins");
        $resultsLabel = $locationSearchWrapper.find(".results-label");
        $districtOptionList = $locationSearchWrapper.find(".district-option");
        $countyOptionsWrapper = $locationSearchWrapper.find(".county-options-container");
        $countyFilter = $locationSearchWrapper.find(".county-filter");
        $cityOptionsWrapper = $locationSearchWrapper.find(".city-options-container");
        $cityFilter = $locationSearchWrapper.find(".city-filter");
        points = [];
        selectedMapPoints = [];
        queryParams = {};
        Handlebars.registerHelper('if_eq', function (a, opts) {
            if (a == 'star') {
                return opts.fn(this);
            } else {
                return opts.inverse(this);
            }
        });
        Handlebars.registerHelper('check', function (a, opts) {
            return (a === null || a === "null" || a === undefined || a.trim().length === 0) ? opts.inverse(this) : opts.fn(this);
        });
        setValuesAfterRefresh();
        getInitialMap();
        const mediaQuery = window.matchMedia('(max-width: 767px)');

        function handleTabletChange(e) {
            if (e.matches) {
                if(!$showAllMarker.hasClass("selected")){
                    $showAllMarker.addClass("selected");
                    //$showAllMarker.html("Show Selected or Closest Pin");
                    selectedMapPoints = points;
                    if(points && points.length > 0){
                        loadMap(); 
                    }
                                  
                }            
            }
        }

        mediaQuery.addEventListener('change', handleTabletChange);

        handleTabletChange(mediaQuery);
    }
    //To select filter values after page refresh
    function setValuesAfterRefresh() {
        let url = new URL(window.location.href);
        let selectedCourtType =  url.searchParams.get(courtType);
        if (selectedCourtType) {
            queryParams[courtType] = selectedCourtType;
            setSelectedFilterOption(courtType);
        }
        let selectedDistrict =  url.searchParams.get(district);
        if (selectedDistrict) {
            queryParams[district] = selectedDistrict;
            setSelectedFilterOption(district);
        }
        let selectedCounty =  url.searchParams.get(county);
        if (selectedCounty) {
            queryParams[county] = selectedCounty;
        }
        let selectedCity =  url.searchParams.get(city);
        if (selectedCity) {
            queryParams[city] = selectedCity;
        }
        
    }
    function initAutoComplete() {
        var autocomplete = new google.maps.places.Autocomplete(...$searchInput, {
            types: ['geocode']
        });
        google.maps.event.addListener(autocomplete, 'place_changed', function () {
            const place = autocomplete.getPlace();
            isSearchMarkerEnabled = true;
            if (place.geometry) {
                lat = place.geometry.location.lat();
                lng = place.geometry.location.lng();
            }
            const searchText = $searchInput.val();
            const searchType = "address";
            locSearch(searchText, searchType);
            $searchInput.focus();
        });
    }
    function getInitialMap() {
        let coords;
        let isDefaultLoc = false;
        // Current location
        df.geolocation.getCurrentLocation().then(
            function (result) {
                coords = result;
                $("#useMyLocation").css("display","inline-block");
                if (coords && coords.lat && coords.lng) {
                    lat = coords.lat;
                    lng = coords.lng;
                    isSearchMarkerEnabled = false;
                    appendQueryParams(coords);
                    return loadResults(coords, isDefaultLoc, "", "geolocation");
                }  
            },
            function () {
                // Default location
                $(".enableLocMessage").css("display","block");
                lat = defaultLatitude;
                lng = defaultLongitude;
                const JVLatLong = {
                    lat: defaultLatitude,
                    lng: defaultLongitude,
                };
                appendQueryParams(JVLatLong);
                return loadResults(JVLatLong, false, "", "geolocation");
            }
        );
    }
    function loadMap(isDefaultLoc) {
        const isLocationSearch = true;
        df.mapHelper.loadMap(...$map, selectedMapPoints, isLocationSearch, isDefaultLoc, mapZoom);

        // If any filters is selected, the map zoom should show nearest pins, else map zoom shows current-location pin
        if(selectedMapPoints && selectedMapPoints.length == 1){
            df.mapHelper.centerMap(selectedMapPoints[0].lat, selectedMapPoints[0].lng, mapZoom);
        }
        else if((queryParams.hasOwnProperty(courtType)) || (queryParams.hasOwnProperty(district)) || (queryParams.hasOwnProperty(county)) || (queryParams.hasOwnProperty(city))) {
            df.mapHelper.centerMap(points[0].lat, points[0].lng, mapZoom);
        }else{ 
            df.mapHelper.centerMap(lat, lng, mapZoom);
        }
    }
    function loadResultList() {
        let resultList = Handlebars.compile($("#search-results-list").html());
        $.each(points, function (index, point) {
            point.index = index + 1;
            let $searchResultsContent = $(resultList(point));
            $searchResultsContainer.append($searchResultsContent);
        });
    }
    //To add dynamic filter options 
    function loadFilterList(filters, filterType, $optionsWrapper) {
        let resultList = Handlebars.compile($("#"+filterType).html());
        $.each(filters, function (index, filter) {
            let $searchResultsContent = $(resultList(filter));
            $optionsWrapper.append($searchResultsContent);
        });
    }
    function loadResults(data, isDefaultLoc, searchText, searchType) {
        $searchResultsContainer.empty();
        $countyOptionsWrapper.empty();
        $cityOptionsWrapper.empty();
        let querParamCount = Object.keys(queryParams).length;
        $filterCount.text(querParamCount);
        let message;
        if(querParamCount > 0) {
            message = "Displaying ";
            if (queryParams.hasOwnProperty(courtType)) {
                let $selectedFilterOption = $("input:checkbox[name='" + courtType + "'][data-query='" + queryParams[courtType] + "']");
                message += $($selectedFilterOption[0]).siblings("label").text()+ " ";
            }
            message += "results"
            if (queryParams.hasOwnProperty(city))
                message += " in " + queryParams[city];
            if (queryParams.hasOwnProperty(county))
                message +=  " in " + queryParams[county];
            if (queryParams.hasOwnProperty(district)) {
                let $selectedFilterOption = $("input:checkbox[name='" + district + "'][data-query='" + queryParams[district] + "']");
                message +=  " in " + $($selectedFilterOption[0]).siblings("label").text();            }
        }else
            message = "Displaying all results";
        $resultsLabel.text(message);
        if (isDefaultLoc) {
            points.push(data);
            return loadMap(isDefaultLoc);
        }
        $locationSearchWrapper.find(".location-option").attr("disabled", "true");
        $searchInput.attr("disabled", "true");
        df.locSearchHelper.getNearbyLocations(data).done(function (res) {
            points = res.locations;
            
            if($showAllMarker.hasClass("selected")){
                selectedMapPoints = points;
            }else{
                if(points.length){
                    selectedMapPoints = [];
                    selectedMapPoints.push(points[0]);
                }
            }
            
            //Enable
            $locationSearchWrapper.find(".location-option").removeAttr("disabled");
            $searchInput.removeAttr("disabled");
            let refinements = [];
                
            for (var key in queryParams) {
                let filterObj = {};
                filterObj['name'] = key;
                filterObj['value'] = queryParams[key];
                refinements.push(filterObj);
            }
            if (points.length) {
                $locErrorMsg.text("");
                analyticsHandler( {    
                        "searchType": courtsLocations, 
                        "searchText": searchText ? searchText : "", 
                        "refinement": refinements,
                        "numberOfResults": points.length
                    }, $map[0]);
                loadMap();
                loadResultList();
                addSearchResultListener();
                let searchedProps = { lat: lat, lng: lng };
          
                if (isSearchMarkerEnabled) {
                    df.mapHelper.addSearchedMarker(searchedProps);
                }
                df.mapHelper.addCurLocMarker(data, data.dist);
            } else {
                analyticsHandler( {    
                    "searchType": courtsLocations, 
                    "searchText": searchText ? searchText : "", 
                    "refinement": refinements,
                    "numberOfResults": "zero"
                }, $map[0]);
                $locErrorMsg.show();
                $locErrorMsg.text("Your search did not return any results");
                df.mapHelper.emptyMarkers();
            }
            if(res.counties.length > 0) {
                $countyFilter.removeClass("d-none");
                loadFilterList(res.counties, "county-filter-option-list", $countyOptionsWrapper);
                setSelectedFilterOption(county);
                addFilterUpdateListener($locationSearchWrapper.find(".county-option"));
            } else
                $countyFilter.addClass("d-none");
            if(res.cities.length > 0) {
                $cityFilter.removeClass("d-none");
                loadFilterList(res.cities, "city-filter-option-list", $cityOptionsWrapper);
                setSelectedFilterOption(city);
                addFilterUpdateListener($locationSearchWrapper.find(".city-option"));
            }else
                $cityFilter.addClass("d-none");
        }).fail(function () {
            //Enable
            $locationSearchWrapper.find(".location-option").removeAttr("disabled");
            $searchInput.removeAttr("disabled");
            console.error("Location Search failed");
        })
    }
    //To set on click listener for dynamically constructed filter option
    function addFilterUpdateListener($filterOptionList) {
        $($filterOptionList).on('click', updateFilter);
    }
    //To set again selected filter option after dynamic populating of the options and after page refresh
    function setSelectedFilterOption(filter) {
        if (queryParams.hasOwnProperty(filter)) {
            let selectedFilterOptionValue = queryParams[filter];
            let $selectedFilterOption = $("input:checkbox[name='" + filter + "'][data-query='" + selectedFilterOptionValue + "']");
            $selectedFilterOption.prop(checked, true);
            if($($selectedFilterOption).data("description")) {
            	let courtDesc = $($selectedFilterOption).data("description");
            	$courtTypeDesc.addClass("d-md-block");
            	$courtTypeDesc.text(courtDesc);
            }
            let $filter = $selectedFilterOption[0].closest(".filter");
            if(filter != courtType && !$($filter).hasClass(active)) {
                $($filter).addClass(active);
                $($filter).find(".options-container").slideDown()
            }
        }
    }
    function locSearch(searchText, searchType) {
        df.geolocation.getLocationDetails($searchInput.val()).then(function (result) {
            $locErrorMsg.text("");
            lat = result.lat;
            lng = result.lng;
            isSearchMarkerEnabled = true;
            if ($searchInput.attr("disabled") == undefined) {
                let data = { lat, lng };
                appendQueryParams(data);
                loadResults(data, false, searchText, searchType);
                $searchInput.focus();
            }
        }, function (err) {
            $locErrorMsg.show();
            $locErrorMsg.text("Please enter a valid address and try again.");
            console.error('An error occurred in getting the address!', err);
        });
    }
    //To append query parameters to the servlet call except lat and lng
    function appendQueryParams(data) {
        for (var key in queryParams) {
            data[key] = queryParams[key];
        }
    }
    function inputSearchLocation(searchText, searchType){
        df.geolocation.getLocationDetails($searchInput.val()).then(function (result) {
            $locErrorMsg.text("");
            lat = result.lat;
            lng = result.lng;
            isSearchMarkerEnabled = true;
            let data = { lat, lng };
            appendQueryParams(data);
            loadResults(data, false, searchText, searchType);
        }, function (err) {
            $locErrorMsg.show();
            $locErrorMsg.text("Please enter a valid address and try again.");
            console.error('An error occurred in getting the address!', err);
        });
    }
    function facetLocation(searchText){
        let coords;
        let isDefaultLoc = false;
        df.geolocation.getCurrentLocation().then(
            function (result) {
                coords = result;
                if (coords && coords.lat && coords.lng) {
                    lat = coords.lat;
                    lng = coords.lng;
                    let data = { lat, lng };
                    appendQueryParams(data);
                    loadResults(data, false, searchText, "geolocation");
                }
            },
            function () {
                // Default location
                lat = defaultLatitude;
                lng = defaultLongitude;
                const JVLatLong = {
                    lat: defaultLatitude,
                    lng: defaultLongitude,
                };
                appendQueryParams(JVLatLong);
                return loadResults(JVLatLong, false, searchText, "geolocation");
            }
        );
    }
    function facetLocationWithDefaultLoc(searchText){   
		let coords;
        let isDefaultLoc = false;
		lat = defaultLatitude;
        lng = defaultLongitude;       
        const JVLatLong = {
        	lat: defaultLatitude,
            lng: defaultLongitude,
         };
        appendQueryParams(JVLatLong);
        loadResults(JVLatLong, false, searchText, "geolocation");
    }                                                               
    function addListeners() {
        $searchInput.keypress(function (e) {
            const searchText = $searchInput.val();
            const searchType = "address";
            if (e.keyCode == ENTER_KEY) {
                locSearch(searchText, searchType);
            }
        });
        $searchIcon.click(function (e) {
            e.preventDefault();
            $searchForm.submit();
        });
        $searchForm.submit(function (e) {
            e.preventDefault();
            const searchText = $searchInput.val();
            const searchType = "address";
            locSearch(searchText, searchType);
        });
        $("#useMyLocation").click(function(){
            $("#useMyLocation").toggleClass("useMyLocation");
            let hasClass = $("#useMyLocation").hasClass("useMyLocation");
            let searchInputValue = $searchInput.val();
			df.geolocation.getCurrentLocation().then(
                function (result) {
                    if((hasClass) || (!hasClass && searchInputValue == "")){

                        let coords;
                        let isDefaultLoc = false;
                        coords = result;
                        if (coords && coords.lat && coords.lng) {
                            lat = coords.lat;
                            lng = coords.lng;
                            isSearchMarkerEnabled = false;
                            let data = { lat, lng };
                            appendQueryParams(data);
                            return loadResults(data, isDefaultLoc, searchInputValue, "geolocation");
                        }
                    }
                    else{
                        inputSearchLocation(searchInputValue, "geolocation");
                    }
                    
                }
            );
        });
        $showAllMarker.click(function(){
            if($showAllMarker.hasClass("selected")){                
                $showAllMarker.removeClass("selected");
                //$showAllMarker.html("Show All Pins")
                 if(points.length){
                    if(selectedMapPoints && selectedMapPoints.length == 1){
                        loadMap();
                    }else{
                        selectedMapPoints = [];
                        selectedMapPoints.push(points[0]);
                        loadMap();
                    }
                    
                    
                }               
            }else{                
                $showAllMarker.addClass("selected");
                //$showAllMarker.html("Show Selected or Closest Pin");
                selectedMapPoints = points;
                loadMap()
            }
        });
        $clearAll.click(function(){
            queryParams = {};
            $("input:checkbox[name='" + courtType + "']").prop(checked, false);
            $("input:checkbox[name='" + district + "']").prop(checked, false);
            $("input:checkbox[name='" + county + "']").prop(checked, false);
            $("input:checkbox[name='" + city + "']").prop(checked, false);
            $courtTypeDesc.removeClass("d-md-block");
            let url = window.location.href;
            if(url.includes("wcmmode=disabled"))
                url = window.location.origin + window.location.pathname + "?wcmmode=disabled";
            else
                url = window.location.origin + window.location.pathname;
            // window.history.pushState({path:url},'',url);
            window.history.replaceState({path:url},'',url);
            
            if($searchInput.val() != "" ){
                if($("#useMyLocation").hasClass("useMyLocation")){
                    facetLocation($searchInput.val(), "geolocation");
                }
                else{
                    inputSearchLocation($searchInput.val(), "address");
                }
            }
            else{
                facetLocation("", "address");
            }
        });
        $($showLocation).on('click', updateFilter);
        
        $($courtTypeIcon).on('click', function () {
        	var $this = $(this);
        	let $iconParent = $this.parent();
        	let $courtTypeModal = $("#courttype-desc-modal");
        	if($iconParent.find(".location-option").data("description")) {
	        	let modalDesc = $iconParent.find(".location-option").data("description");
	        	let modalHeading = $iconParent.find(".location-option-label").text();
	        	$modalTitle = $courtTypeModal.find(".modal-title");
	        	$modalTitle.text(modalHeading);
	        	$modalBody = $courtTypeModal.find(".modal-body");
	        	$modalBody.text(modalDesc);
	        	$this.attr('data-toggle', 'modal');
	        	$this.attr('data-target', '#courttype-desc-modal');
        	}
        });
        
        $($districtOptionList).on('click', updateFilter);
        $searchResultViewOptions.click(function (e) {
            e.preventDefault();
            $searchResultViewOptions.removeClass("selected");
            let $targetEle = $(e.target);
            if ($targetEle.hasClass("option")) {
                $selectedResultView = $targetEle;
            } else {
                $selectedResultView = $targetEle.closest(".option");
            }
            $selectedResultView.addClass("selected");
            const classesToHideViews = "d-none d-xl-block";
            if ($selectedResultView.hasClass("map-toggle")) {
                displayMap(classesToHideViews);
            } else if ($selectedResultView.hasClass("list-toggle")) {
                displayList(classesToHideViews);
            } else if ($selectedResultView.hasClass("filter-by")) {
                displayFilter(classesToHideViews);
            }
        });
        //To open and close the filters accordion
        $('.cmp-location-search .refine-by-filters .title').on('click', function(e) {
            var $this = $(this);
            if ($this.parent().hasClass(active)) {
                $this.siblings('.options-container').slideUp();
                $this.parent().removeClass(active);
            } else {
                closeOpenFilterDropdowns();
                $this.siblings('.options-container').slideDown();
                $this.parent().addClass(active);
            }
        });

        //Filter dropdowns now overlay the map, so close the open one when the
        //user clicks outside the filter bar or presses Escape (desktop only)
        function closeOpenFilterDropdowns() {
            $('.cmp-location-search .refine-by-filters .filter.' + active)
                .removeClass(active)
                .find('.options-container').slideUp();
        }
        $(document).on('click', function (e) {
            if (window.innerWidth <= 767) {
                return;
            }
            if ($(e.target).closest('.cmp-location-search .refine-by-filters .filter').length) {
                return;
            }
            closeOpenFilterDropdowns();
        });
        $(document).on('keydown', function (e) {
            if (e.key === 'Escape' || e.keyCode === 27) {
                closeOpenFilterDropdowns();
            }
        });
        const directionsClass = ".directions";
        $locationSearchWrapper.on("click", directionsClass, function (e) {
            const $targetEle = $(e.target);
            let $selDir;

            if ($targetEle.hasClass(directionsClass.substr(1))) {
                $selDir = $targetEle;
            } else {
                $selDir = $targetEle.closest(directionsClass);
            }
            const $selParent = $selDir.closest(".search-content");
            const $selAddr = $selParent.find(".addr");
            const selAddr = $selAddr.first().data("addr");
            const $coordsEle = $selDir.next(".coords");
            const coords = $coordsEle.text().split("/");
            const selLat = coords[0];
            const selLng = coords[1];
            const selCoords = { lat: selLat, lng: selLng };
            const srchCoords = { lat: lat, lng: lng };
            df.mapHelper.loadDirectionMap(srchCoords, selCoords, selAddr);
        });
    }
    function updateFilter(e) {
        let $target = $(e.target);
        let paramKey = $($target).attr("name");

        if($($target).is(':checked')) {
            let value = $($target).data("query");
          
            if(paramKey == courtType) {
              	if($($target).data("description")) {
            		let courtDesc = $($target).data("description");
            		$courtTypeDesc.addClass("d-md-block");
            		$courtTypeDesc.text(courtDesc);
            	}
            	else {
            		$courtTypeDesc.removeClass("d-md-block");
            	}
            }
            
            else if(paramKey == district) {
                    if (queryParams.hasOwnProperty(county)) {
                        delete queryParams[county];
                    }
                    if (queryParams.hasOwnProperty(city)) {
                        delete queryParams[city];
                    }
                    $("input:checkbox[name='" + county + "']").prop(checked, false);
                    $("input:checkbox[name='" + city + "']").prop(checked, false);
            }

                queryParams[paramKey] = value;
                let $group = $("input:checkbox[name='" + paramKey + "']");
                $group.prop(checked, false);
                $target.prop(checked, true);
        }

        else if (paramKey in queryParams) {
               if(paramKey == courtType) {
                    $courtTypeDesc.removeClass("d-md-block");
                }
                if(paramKey == district){
                    $("input:checkbox[name='" + county + "']").prop(checked, false);
                    $("input:checkbox[name='" + city + "']").prop(checked, false);
                    delete queryParams['county'];
                    delete queryParams['city'];
                }
                if(paramKey == county){
                    $("input:checkbox[name='" + city + "']").prop(checked, false);
                    delete queryParams['city'];
                }
                delete queryParams[paramKey];
                $target.prop(checked, false);
        }

        let url = window.location.origin + window.location.pathname;
        if(window.location.search && window.location.search.includes("wcmmode=disabled")) {
            url += "?wcmmode=disabled";
            for (var key in queryParams) {
                url += "&"+key+"="+queryParams[key];
            }
        }
        else {
            if(Object.keys(queryParams).length > 0)
                url += "?"
            for (const [index, [key, value]] of Object.entries(Object.entries(queryParams))) {
                if(index != 0){
                    url += "&"+key+"="+queryParams[key];
                }
                else{
                    url += key+"="+queryParams[key];
                }
            }
        }
        // window.history.pushState({path:url},'',url);
        window.history.replaceState({path:url},'',url);


        if($searchInput.val() != "" ){
            if($("#useMyLocation").hasClass("useMyLocation")){
                facetLocationWithDefaultLoc("", "geolocation");  
            }
            else{
                inputSearchLocation($searchInput.val(), "address");
            }
        }
        else{
            facetLocation("", "address");
        }
    };
    function addSearchResultListener() {
        $searchResults = $searchResultsContainer.find(".result");
        if (window.innerWidth <= 767) {
            $searchResults.on('click', selectMarker);
        } else {
            $searchResults.on('mouseenter', selectMarker);
        }

    }
    function selectMarker(e){
        let $targetEle = $(e.target);
            if ($targetEle.hasClass("result")) {
                $selectedSearchResult = $targetEle;
            } else {
                $selectedSearchResult = $targetEle.closest(".result");
            }
            const selectedSearchResultClasses = $selectedSearchResult.attr('class');
            let selectedSearchResultIndex = selectedSearchResultClasses.split(" ").pop();
            if(selectedSearchResultIndex && selectedSearchResultIndex !== "selected")
            {
                selectSearchResult($selectedSearchResult);
                if (selectedSearchResultIndex === "star") {
                    df.mapHelper.resetLastMarker();
                    return;
                }
                //df.mapHelper.selectMarker(Number(selectedSearchResultIndex) - 1, true);
                const idx = Number(selectedSearchResultIndex) - 1;
                const point = points[idx];
                if($showAllMarker.hasClass("selected")){
                    selectedMapPoints = points;
                    df.mapHelper.selectMarker(Number(selectedSearchResultIndex) - 1, true);
                    df.mapHelper.centerMap(point.lat, point.lng, mapZoom);

                }else{
                    //selectedMapPoints = [];
                    //selectedMapPoints.push(points[idx]);
                    selectedMapPoints = [];
                    selectedMapPoints.push({
                        ...points[idx],
                        originalIndex: idx
                    });
                    loadMap();
                }
            }
            
    }
    function selectSearchResult(searchResult) {
        $searchResults = $searchResultsContainer.find(".result");
        let $searchResult;
        $searchResults.removeClass("selected");
        if (typeof (searchResult) === "number") {
            let index = searchResult;
            $searchResult = $($searchResults[index]);
        } else if (typeof (searchResult) === "string") {
            let index = 0;
            $searchResult = $($searchResults[index]);
        } else {
            $searchResult = searchResult;
        }
        $searchResult.addClass("selected");
        //$rightPane.scrollTop(0);
        //$rightPane.scrollTop($searchResult.offset().top - $rightPane.offset().top - 10);
    }
    function displayMap(classesToHide) {
        $map.removeClass(classesToHide);
        $searchResultsContainer.addClass(classesToHide);
        $filterCbxsContainer.addClass(classesToHide);
    }
    function displayList(classesToHide) {
        $searchResultsContainer.removeClass(classesToHide);
        $map.addClass(classesToHide);
        $filterCbxsContainer.addClass(classesToHide);
    }
    function displayFilter(classesToHide) {
        $filterCbxsContainer.removeClass(classesToHide);
        $map.addClass(classesToHide);
        $searchResultsContainer.addClass(classesToHide);
    }
    return { _init, addListeners, initAutoComplete, selectSearchResult };
})();
$(function () {

    LocationDetail = {
        LOCATION_DETAIL_COMP_SELECTOR: ".location-detail-wrapper[data-staff-list]",
        LAT: "lat",
        LNG: "lng",
        COURT_TYPE: "court-type",
        STAFF_LIST: "staff-list",
        DEFAULT_LAT: "default-lat",
        DEFAULT_LNG: "default-lng",

        init: function () {
            LocationDetail.$cmpLocationDetail = $(LocationDetail.LOCATION_DETAIL_COMP_SELECTOR);
            LocationDetail.staffList = LocationDetail.$cmpLocationDetail.data(LocationDetail.STAFF_LIST);
            LocationDetail.staffListTable = LocationDetail.$cmpLocationDetail.find(".staff-list");

            LocationDetail.branchAddress = LocationDetail.$cmpLocationDetail.find(".location-address").first().data("addr");
            let lat = LocationDetail.$cmpLocationDetail.data(LocationDetail.LAT);
            let lng = LocationDetail.$cmpLocationDetail.data(LocationDetail.LNG)
            LocationDetail.defaultLat = LocationDetail.$cmpLocationDetail.data(LocationDetail.DEFAULT_LAT);
            LocationDetail.defaultLng = LocationDetail.$cmpLocationDetail.data(LocationDetail.DEFAULT_LNG)
            let courtType = LocationDetail.$cmpLocationDetail.data(LocationDetail.COURT_TYPE)

            df = df || {};
            df.mapHelper = df.mapHelper || new _MapHelper();
            df.geolocation = df.geolocation || new _Geolocation();

            const isLocationSearch = false;
            let isDefaultLoc = false;
            let detail = {
                id: 0,
                lat,
                lng,
                courtType,
                pagePath: window.location.href
            }
            let result = [detail];
            df.mapHelper.loadMap( $("#heroMap")[0], result, isLocationSearch, isDefaultLoc, 10);
            LocationDetail.bindEventListeners();
            LocationDetail.initExpandableCourtNotes();

            if (LocationDetail.staffList.staff.length > 0)
                LocationDetail.loadDataTable();
            
        },

        setMapVisibility: function (showMap) {
            const $mapContainer =
                LocationDetail.$cmpLocationDetail.find("#heroMapContainer");
            const $toggle = LocationDetail.$cmpLocationDetail.find(".map-toggle");
            const $toggleText = $toggle.find(".map-toggle-text");
            const $chevron = $toggle.find(".map-toggle-chevron");

            if (showMap) {
                $mapContainer.removeAttr("hidden");
                $toggle.attr("aria-expanded", "true");
                $toggle.attr("data-aa-tracking", "location-detail-hide-map");
                $toggleText.text("Hide Map");
                $chevron.removeClass("fa-chevron-down").addClass("fa-chevron-up");
            } else {
                $mapContainer.attr("hidden", true);
                $toggle.attr("aria-expanded", "false");
                $toggle.attr("data-aa-tracking", "location-detail-show-map");
                $toggleText.text("Show Map");
                $chevron.removeClass("fa-chevron-up").addClass("fa-chevron-down");
                $toggle.focus();
            }
        },
        bindEventListeners: function () {

            LocationDetail.$cmpLocationDetail.find(".map-toggle").on("click", function () {
                const isExpanded = $(this).attr("aria-expanded") === "true";
                LocationDetail.setMapVisibility(!isExpanded);
            });

            //to show the direction
            $(".location-detail-container .loc-direction").on('click', function(ev) {
                ev.preventDefault();
                let destination = {};
                let source = {};

                df.geolocation.getCurrentLocation().then(function (result) {
                    source = result;
                    console.log("source ",source);
                    df.geolocation.getLocationDetails(LocationDetail.branchAddress)
                        .then(function(result) {
                            destination = result;
                            console.log("destination ",destination);
                            if (!(jQuery.isEmptyObject(destination)) && !(jQuery.isEmptyObject(source))) {
                                df.mapHelper.loadDirectionMap(source, destination, LocationDetail.branchAddress);
                            } else {
                                //to handle error
                            }
                        }, function(err) {
                            console.error('An error occurred in getting the address!', err);
                        });
                }, function () {
                        console.log("current location is disabled")
                    df.geolocation.getLocationDetails(LocationDetail.branchAddress)
                    .then(function(result) {
                        source['lat'] = LocationDetail.defaultLat ;
                        source['lng'] = LocationDetail.defaultLng;
                        destination = result;
                        if (!(jQuery.isEmptyObject(destination))) {
                            df.mapHelper.loadDirectionMap(source, destination, LocationDetail.branchAddress);
                        } else {
                            //to handle error
                        }
                    }, function(err) {
                        console.error('An error occurred in getting the address!', err);
                    });
                });
            });

        },
        loadDataTable: function () {
            let table = $(LocationDetail.staffListTable).DataTable({ 
                responsive: true,
                "data":  LocationDetail.staffList.staff,
                destroy: true,
                paging: false,
                select: "single",
                "searching": false,
                info: false,
                "columns": [
                    {
                    "className": 'details-control',
                    "orderable": false,
                    "data": "suboridinate",
                    "defaultContent": '',
                    "render": function(data, type) {
                      if (data && data.length) {
                        return '<i class="fa fa-plus-square"></i>';
                      }
                    },
                    width: "15px"
                  },
                  {
                    "data": 'name[, ]',
                    "render": function(data, type, row) {
                        if(row.firstName)
                            return row.lastName+", "+row.firstName;
                         else
                            return row.lastName;
                      },               
                  },
                  {
                    "data": 'position'
                  },
                  {
                    "data": 'email',
                    "render": function(data, type) {
                        let email = '';
                        if(data) {
                            for (let i = 0; i < data.length; i++) {
                                if(email)
                                email += ", <a href=mailto:"+data[i]+">"+data[i]+"</a>"
                                else
                                    email += "<a href=mailto:"+data[i]+">"+data[i]+"</a>"
                            }
                        }
                        if(!email)
                            email = 'Unpublished';
                        return email;
                      },   
                  },
                  {
                   	"data": 'phone',
                     	"render": function(data, type) {
                         let phone = '';
                          if(data) {
                              for (let i = 0; i < data.length; i++) {
                                  if(phone)
                                     phone += ', <a href="tel:'+data[i]+'">'+data[i]+'</a>'
                                  else
                                     phone += '<a href="tel:'+data[i]+'">'+data[i]+'</a>'
                              }
                          }
                          return phone;
                        }
                   }
                ],
                "order": [
                    [1, 'asc']
                ]
             });

             //To construct subordinate rows
             table.rows().every( function () {
                let node = this.node();
                let rowClass = $(node).attr('class');
                let row = table.row(node);
                let subordinates = row.data().suboridinate;
                if (subordinates && subordinates.length) {
                    row.child(LocationDetail.format(subordinates));
                    $(row.child()).addClass(rowClass);
                }
              });

               //To update subordinate rows class on sorting to match with the parent row to maintain background color
              table.on( 'order.dt', function () {
                table.rows().every( function () {
                    let node = this.node();
                    let rowClassList = $(node).attr('class').split(' ');
                    let rowClass = '';
                    for (let i = 0; i < rowClassList.length; i++) {
                        if (rowClassList[i] == 'odd' || rowClassList[i] == 'even') {
                            rowClass = rowClassList[i];
                            break;
                        }
                    }
                    let row = table.row(node);
                    let subordinates = row.data().suboridinate;
                if (subordinates && subordinates.length) {
                  $(row.child()).removeClass().addClass(rowClass);
                }
                });
            
              } );

                // Add event listener for opening and closing details
            $(LocationDetail.staffListTable).on('click.staffDetails', 'td.details-control', function() {
                let tr = $(this).closest('tr');
                let row = table.row(tr);

                if (row.child.isShown()) {
                // This row is already open - close it
                row.child.hide();
                $(this).html('<i class="fa fa-plus-square"></i>');
                } else {
                // Open this row
                row.child.show();
                $(this).html('<i class="fa fa-minus-square"></i>');
                }
            });
        },
        format: function(subordinates) {
            let tr = "";
            for (let index = 0; index < subordinates.length; index++) {
                tr = tr +
                    '<tr role="row">' +
                    '<td>' + subordinates[index].lastName+", "+subordinates[index].firstName + '</td>';
                    
                tr = tr +
                    '<td>' + subordinates[index].position + '</td>';

                let emailArray = subordinates[index].email;
                let email = ''
                if(emailArray) {
                    for (let i = 0; i < emailArray.length; i++) {
                        if(email)
                        email += ", <a href=mailto:"+emailArray[i]+">"+emailArray[i]+"</a>";
                        else
                            email += "<a href=mailto:"+emailArray[i]+">"+emailArray[i]+"</a>";
                    }
                }
                if(!email)
                    email = 'Unpublished';
                tr = tr +
                    '<td>' + email + '</td>';

				let phoneArray = subordinates[index].phone;
                let phone = ''
                if(phoneArray) {
                    for (let i = 0; i < phoneArray.length; i++) {
                        if(phone)
                        phone += ', <a href="tel:'+phoneArray[i]+'">'+phoneArray[i]+'</a>';
                        else
                        phone += '<a href="tel:'+phoneArray[i]+'">'+phoneArray[i]+'</a>';
                    }
                }
                tr = tr +
                    '<td>' + phone + '</td>' +
                '</tr>';
            }
            return '<table cellpadding="5" cellspacing="0" border="0">' +
              tr +
          
              '</table>';
          },
    initExpandableCourtNotes: function () {
        const MAX_HEIGHT = 150;
        LocationDetail.$cmpLocationDetail
            .find(".location-additional-details")
            .each(function () {

                const $content = $(this);
                const $toggle = $content.next(".location-notes-toggle");

                if (!$toggle.length) {
                    return;
                }

                if ($content[0].scrollHeight <= MAX_HEIGHT) {
                    return;
                }

                $content.addClass("is-collapsed");

                $toggle.removeAttr("hidden");

                $toggle.on("click", function () {

                    const expanded =
                        $toggle.attr("aria-expanded") === "true";

                    if (expanded) {

                        $content.addClass("is-collapsed");

                        $toggle.attr("aria-expanded", "false");

                        $toggle
                            .find(".location-notes-toggle-text")
                            .text("Read More");

                        $toggle
                            .find("svg")
                            .removeClass("fa-chevron-up")
                            .addClass("fa-chevron-down");

                    } else {

                        $content.removeClass("is-collapsed");

                        $toggle.attr("aria-expanded", "true");

                        $toggle
                            .find(".location-notes-toggle-text")
                            .text("Show Less");

                        $toggle
                            .find("svg")
                            .removeClass("fa-chevron-down")
                            .addClass("fa-chevron-up");
                    }
                });
            });
        },
    }
    if ( $(LocationDetail.LOCATION_DETAIL_COMP_SELECTOR).length > 0 ) {
        LocationDetail.init();
    }
})
$(function () {

	function init(heroBanner) {
        var cmpId = $(heroBanner).find("div.cmp-teaser").attr("data-id");
        var verticalPosition = $(heroBanner).find("div.cmp-teaser").attr("data-verticalposition");
        var textPanel = $("#" + cmpId + " .text-panel");
        var textPanelHeight = textPanel.outerHeight();
        var desktopImageHeight = $("#" + cmpId + " .cmp-teaser__image img").height();

        if(desktopImageHeight <= textPanelHeight) {
            textPanel.css("top", "auto");
            textPanel.css("bottom", '0');
        }else {
            var desktopVerticalAlignVal = (desktopImageHeight-textPanelHeight) * (verticalPosition / 100);
            textPanel.css("top", desktopVerticalAlignVal + 'px');
        }
    }

    $(document).ready(function() {

        var heroBanners = $(".herobanner.teaser");
        $.each(heroBanners, function(i, heroBanner) {
            init(heroBanner);
        });
    
    });


});

FormsSearch = {
    SEARCH_COMP_SELECTOR: ".cmp-forms-search",
    SEARCH_COMP_FORM: ".search-form",
    SEARCH_COMP_INPUT: ".search-input-text",
    CASE_TYPE_ERROR_MSG: ".error-message",
    SEARCH_RESULTS_PAGE_DATA: "search-results-page",
    SEARCH_COMP_CASE_TYPE_VALUE: "default", //Default value of the caseType dropdown
    SEARCH_TEXT_QUERY_PARAM_KEY: "q",
    SEARCH_CASE_TYPE_QUERY_PARAM_KEY: "case-type",
    CASE_TYPE_DROPDOWN: "#select-field",
    init: function () {
        FormsSearch.$cmpSearch = $(FormsSearch.SEARCH_COMP_SELECTOR);
        FormsSearch.$cmpSearchForm = $(FormsSearch.SEARCH_COMP_SELECTOR).find(FormsSearch.SEARCH_COMP_FORM);
        FormsSearch.$cmpSearchInput = $(FormsSearch.SEARCH_COMP_SELECTOR).find(FormsSearch.SEARCH_COMP_INPUT);
        FormsSearch.$caseTypeDropdown = $(FormsSearch.SEARCH_COMP_SELECTOR).find(FormsSearch.CASE_TYPE_DROPDOWN);

        FormsSearch.searchResultsPage = FormsSearch.$cmpSearch.data(FormsSearch.SEARCH_RESULTS_PAGE_DATA);
        FormsSearch.bindEventListeners();
        FormsSearch.setValuesAfterRefresh();
    },
    setValuesAfterRefresh: function () {
        let url = new URL(window.location.href);
        let selectedCaseType =  url.searchParams.get(FormsSearch.SEARCH_CASE_TYPE_QUERY_PARAM_KEY);
        if (!selectedCaseType) 
            selectedCaseType = "default";
        FormsSearch.SEARCH_COMP_CASE_TYPE_VALUE = selectedCaseType;
        FormsSearch.$caseTypeDropdown.val(selectedCaseType);
        FormsSearch.$caseTypeDropdown.selectmenu("refresh");
        let searchText =  url.searchParams.get(FormsSearch.SEARCH_TEXT_QUERY_PARAM_KEY);
        if (searchText)
            FormsSearch.$cmpSearchInput.val(decodeURIComponent(searchText));
        else
            FormsSearch.$cmpSearchInput.val(decodeURIComponent(''));

    },
    bindEventListeners: function () {
        FormsSearch.$cmpSearchForm.submit(function(event){
            event.preventDefault();
            let searchText = FormsSearch.$cmpSearchInput.val().trim();
            if (FormsSearch.SEARCH_COMP_CASE_TYPE_VALUE != 'default')
                FormsSearch.submitHandler(searchText);
            else
                FormsSearch.$cmpSearch.find(FormsSearch.CASE_TYPE_ERROR_MSG).removeClass("d-none");
        });  
    },
    submitHandler: function(searchText) {
        let searchURL = window.location.origin+FormsSearch.searchResultsPage;
        let url = new URL(searchURL);
        if(searchText)
            url.searchParams.set(FormsSearch.SEARCH_TEXT_QUERY_PARAM_KEY, encodeURIComponent(searchText));

        url.searchParams.set(FormsSearch.SEARCH_CASE_TYPE_QUERY_PARAM_KEY, FormsSearch.SEARCH_COMP_CASE_TYPE_VALUE);
        window.location.href = url.href;
    },

  }
  
$( function() {
    //To initialize Jquery UI on the select dropdown
    $(".cmp-forms-search #select-field").selectmenu({
        classes: {"ui-selectmenu-menu": "case-type-dropdown"},
        change: function(event, ui) {
            FormsSearch.SEARCH_COMP_CASE_TYPE_VALUE = ui.item.value;
            if (FormsSearch.SEARCH_COMP_CASE_TYPE_VALUE != 'default')
                FormsSearch.$cmpSearch.find(FormsSearch.CASE_TYPE_ERROR_MSG).addClass("d-none");
            else
                FormsSearch.$cmpSearch.find(FormsSearch.CASE_TYPE_ERROR_MSG).removeClass("d-none");
        },
        open: function( event, ui ) {
            let selectedValue =$(".ui-selectmenu-text").html();
			let listElements = $("#select-field-menu div.ui-menu-item-wrapper");
            $.each(listElements, function( index, li ) {
                if ($(li).html() === selectedValue)
                    $(li).addClass("ui-menu-selected");
                else
                     $(li).removeClass("ui-menu-selected");
            });
        }
    });
    $("#select-field-button").attr("aria-label","select-field-button");
    $("#select-field-button").attr("aria-controls","select-field-menu");
    FormsSearch.init();
});
$(function () {
    $('.all-case-types-container .acc-button').on('click', function(e) {
        e.preventDefault();
        var $this = $(this);
        if ($this.parent().hasClass('active')) {
            $this.parent().siblings('.acc-body').slideUp();
            $this.parent().removeClass('active');
        } else {
            $('.all-case-types-container .acc-body').slideUp();
            $('.all-case-types-container .acc-header').removeClass('active');
            $this.parent().siblings('.acc-body').slideToggle();
            $this.parent().toggleClass('active');
        }
    });
})
$(function(){
    MegaMenu = {
        MEGAMENU_COMP_SELECTOR: ".utcourts-megamenu",
        MEGAMENU_DROPDOWN_EXTEND_SELECTOR: ".dropdown-extend",
        MEGAMENU_DROPDOWN_EXTEND_MENU_SELECTOR: ".dropdown-extend-menu",
        MEGAMENU_TOP_NAV_SELECTOR : "a.aa-topnav",
        MEGAMENU_TOP_NAV_CTA_SELECTOR : "a.aa-topnav-cta",
        init: function () {
            MegaMenu.$cmpMegaMenu = $(MegaMenu.MEGAMENU_COMP_SELECTOR);
            MegaMenu.$parentMenu = MegaMenu.$cmpMegaMenu.find(MegaMenu.MEGAMENU_DROPDOWN_EXTEND_SELECTOR); 
            MegaMenu.$flyoutPanel = MegaMenu.$cmpMegaMenu.find(MegaMenu.MEGAMENU_DROPDOWN_EXTEND_MENU_SELECTOR);
            MegaMenu.$topNav = MegaMenu.$flyoutPanel.find(MegaMenu.MEGAMENU_TOP_NAV_SELECTOR);
            MegaMenu.$topNavCTA = MegaMenu.$flyoutPanel.find(MegaMenu.MEGAMENU_TOP_NAV_CTA_SELECTOR);
            MegaMenu.bindEventListeners();
        },
        bindEventListeners: function () {
            MegaMenu.onClickOutside();
            MegaMenu.onEscapeClick();
        },
        onClickOutside: function () {
            //To close Megamenu Flyout when clicking outside
            $(".basicpage").on("click", function(e) {
                let $this = $(e.target);
                if ($this.parents(".utcourts-megamenu").length < 1 && MegaMenu.$parentMenu.hasClass("expanded-sub")) {
                    MegaMenu.$parentMenu.removeClass("expanded-sub");
                    MegaMenu.$flyoutPanel.removeClass("show");
                    MegaMenu.$flyoutPanel.addClass("hide");
                }
            });
        },
        onEscapeClick: function () {
            //To close Megamenu Flyout when clicking escape key
            $(".basicpage").on("keyup", function(e) {
                if (e.keyCode == 27) {
                    let $this = $(e.target);
                    if ($this.find(".utcourts-megamenu").length == 0 && MegaMenu.$parentMenu.hasClass("expanded-sub")) {
                        MegaMenu.$parentMenu.removeClass("expanded-sub");
                        MegaMenu.$flyoutPanel.removeClass("show");
                        MegaMenu.$flyoutPanel.addClass("hide");
                        MegaMenu.$topNav.attr("tabindex", "-1");
                        MegaMenu.$topNavCTA.attr("tabindex", "-1");
                    }
                 }
            });
        },

    }
    if ( $(MegaMenu.MEGAMENU_COMP_SELECTOR).length > 0 ) {
        MegaMenu.init();
    }
    let $cmpMegaMenu_top_nav_link_selector=$("a.aa-topnav.nav-link");
    let $cmpMegaMenu_top_nav_cta = $("a.aa-topnav-cta");
    let megamenu_nav_category_selector=".nav-category a.aa-topnav";
    let megamenu_top_nav_cta=".aa-topnav-cta";

     // Intranet usecase: On adding links to level-1 navigation pages, remove click listener in nav-category
     if ($(".nav-category").hasClass("level-1-link")) {
        $('.nav-category').off('click');
    }
	$('.utcourts-megamenu a.nav-link.no-follow').on('click', function (event) {
        event.preventDefault();
        let parent = $(this).parent();
        let mobileIcon = $(".mobile-expand");
        if(!window.getComputedStyle(mobileIcon[0])['none']) {
            $cmpMegaMenu_top_nav_link_selector.attr("tabindex", "0");
            $cmpMegaMenu_top_nav_cta.attr("tabindex", "-1");
            if ($(this).attr("aria-expanded") === "true") {
                parent.find(megamenu_nav_category_selector).removeAttr("tabindex");
                parent.find(megamenu_top_nav_cta).removeAttr("tabindex");
            }else{
                parent.find(megamenu_nav_category_selector).attr("tabindex", "-1");
                parent.find(megamenu_top_nav_cta).attr("tabindex", "-1");
            }
        }
    });
})
$(function(){
    $(".cmp-carousel-container").each(function(index, item) {
        let images = $(this).find('.carousel-bg-images').val();
        if (images && images!='null') {
            let imageList = JSON.parse(images);
            imageList= imageList.map(function(item, index, array) {
                return encodeURI(item);
            });
            //initially set the first image as background
            $(this).css("background-image", "url(" + imageList[0] + ")");
            if (imageList.length > 1) {
                //start the transition from second image
                let bgImageIndex = 1; 
                setInterval(function($carouselContainer) {
                    $($carouselContainer).css("background-image", "url(" + imageList[bgImageIndex] + ")");
                    bgImageIndex++;
                    if(bgImageIndex == imageList.length)
                        bgImageIndex = 0;
                }, 4000, $(this));
            }
        }
    });
});
$(function() {
    //Default number of results per page.
    let resultsPerPage = 10;

    //dropdown for selecting the results per page.
    $( "#select-resultsperpage" ).selectmenu({
            classes: {"ui-selectmenu-menu": "resultsperpage-dropdown"},
            change: function(event, ui) {
              var searchParams = new URLSearchParams(location.search)
                  searchParams.set("size",ui.item.value);
                  searchParams.delete('rows');
                  location.href = location.pathname + "?"+searchParams.toString();
            }
      });

      $(".filter-list :checkbox").change(function(){
         var checkbox = $(this);
         var searchParams = new URLSearchParams(location.search);

        if(checkbox.is(":checked")){
            var filterValue = checkbox.val();
            var filterNum = checkbox.data("filter-num");
            if(filterValue.indexOf("html") > 0){
                   filterValue = "text/html";
            }
              searchParams.delete('rows');
              searchParams.set("filters",filterValue);
              searchParams.set("filters",filterValue);
              searchParams.set("index",filterNum);
        }else{
             searchParams.delete('filters');
              searchParams.delete('index');
        }

            location.href = location.pathname + "?"+searchParams.toString();
      });

    //on mobile filter should be dropdown
    $('.filter-dropdown').on('click', function(e) {
        e.preventDefault();
        if ($(this).parent().hasClass('active')) {
            $(this).parent().siblings('.filter-list').slideUp();
            $(this).parent().removeClass('active');
        } else {
            $(this).siblings('.filter-list').slideToggle();
            $(this).toggleClass('active');
        }
    });

});
$( function() {
     $(".cmp-mediator-travel #utah-counties").selectmenu({
            classes: {"ui-selectmenu-menu": "utah-counties"},
            change: function(event, ui) {
                // SiteSearch.SEARCH_COMP_LOCATION_VALUE = ui.item.value;
                var currentUrl = location.pathname;
                var redirectUrl = currentUrl.substring(0,currentUrl.lastIndexOf("."))+".detail.html?county="+ui.item.value;
                if(currentUrl.indexOf(".detail.") > 0){
                    redirectUrl = currentUrl+"?county="+ui.item.value;
                }
                location.href = redirectUrl;
            },
            open: function( event, ui ) {

                var selectedValue =$(".ui-selectmenu-text").html();
    			var listElements = $("#utah-counties-menu div.ui-menu-item-wrapper");
                $.each(listElements, function( index, li ) {
                    if($(li).html() === selectedValue){
                        $(li).addClass("ui-menu-selected");
                    }else{
                         $(li).removeClass("ui-menu-selected");

                    }
                });
            }
        });
});


$(document).ready(function() {
    
			var vid = $('.versioncompare .versionUrl').val();
			var pagePath = $('.versioncompare .pagePath').val();


			var DIFFRESOURCES_PATH = "/mnt/overlay/wcm/core/content/sites/diffresources.html";
			var VERSIONHISTORY_PATH = "/mnt/overlay/wcm/core/content/sites/versionhistory/_jcr_content.txt";


            function compareVersion(redirectTo, success) {
                    if (success) {
                        var url = DIFFRESOURCES_PATH + pagePath + "?item=" + redirectTo + "&sideBySide&versionId=" + vid;
                        window.document.location.href = Granite.HTTP.externalize(url); 
                    } 
                }

            $(".versioncompare .version-button").click(function(e) {
				if (vid && pagePath) {
                    $.ajax({
                      type: "post",
                      url: Granite.HTTP.externalize(VERSIONHISTORY_PATH),
                      dataType: "text",
                      data: { versionId: vid, wcmmode: "disabled" },
                      success: function(redirectTo) {
                          compareVersion(redirectTo, true);
                      },
                      
                      error: function(redirectTo) {
                         compareVersion(redirectTo, false);
                	  }
                   });
				}
            });
        });
$(function () {
    var scrollBtn = $('.scroll-down-indicator');
    if ($("body").height() > $(window).height()) {
    	scrollBtn.addClass('show');
    }

     $(window).scroll(function() {
          if ($(window).scrollTop() > 300) {
              scrollBtn.removeClass('show');
          }
         else {
      		scrollBtn.addClass('show');

    	}
     });

    scrollBtn.on('click', function(e) {
    	e.preventDefault();
    	$('html, body').animate({scrollTop:310});
  	});
})
$(function () {

// START :: Display setup for feedback component only in the allowed pages
  const feedbackComponentAllowedPages = ["self-help", "legal-help"];
  var feedbackCanBeAllowed = false;

  feedbackComponentAllowedPages.forEach(function (pageItem) {
    if (window.location.href.indexOf(pageItem) > -1) {
      feedbackCanBeAllowed = true;
    }
  });

  var feedbackContainer = $(".feedback-container");
  if (feedbackCanBeAllowed) {
    $(feedbackContainer).show();
  }
// END :: Display setup for feedback component only in the allowed pages

  var feedbackBtn = $(".feedback-container .feedback-btn");
  var thumbsBtn = $("#feedback-modal .thumbs-btn");
  var thumbsUpBtn = $("#feedback-modal .thumbs-btn.up");
  var thumbsDownBtn = $("#feedback-modal .thumbs-btn.down");
  var feedbackMsg = $("#feedback-modal .feedback-msg");
  var positiveMsg = $("#feedback-modal .positiveMsg").val();
  var negativeMsg = $("#feedback-modal .negativeMsg").val();

  feedbackContainer.on("click", function () {
    var $this = $(this);
    $(feedbackBtn).addClass("black-bg");
    $this.attr("data-toggle", "modal");
    $this.attr("data-target", "#feedback-modal");
    $(thumbsBtn).attr("disabled", false);
  });

  thumbsUpBtn.on("click", function () {
    $(thumbsUpBtn).addClass("black-bg");
    $(thumbsBtn).css("pointer-events","none");
    $(thumbsBtn).attr("disabled", true);
    $(thumbsDownBtn).removeClass("black-bg");
    $(feedbackMsg).append(positiveMsg);
  });

  thumbsDownBtn.on("click", function () {
    $(thumbsDownBtn).addClass("black-bg");
    $(thumbsBtn).css("pointer-events","none");
    $(thumbsBtn).attr("disabled", true);
    $(thumbsUpBtn).removeClass("black-bg");
    $(feedbackMsg).append(negativeMsg);
  });

  $("#feedback-modal").on("hidden.bs.modal", function () {
    $(feedbackBtn).removeClass("black-bg");
  });
});


EmailForm = {
  URL_EXTENSION : ".emailForm.json",
  SUCCESS_RESPONSE : "success",
  TO_ADDRESS : "email-to-addresses",
  CC_ADDRESS : "email-cc-addresses",
  STATIC_SUBJECT : "email-subject",
  NODE_PATH: "node-path",

  init : function () {
    EmailForm.$formWrapper = $(".email-form-wrapper");
    EmailForm.toAddress = EmailForm.$formWrapper.data(EmailForm.TO_ADDRESS);
    EmailForm.ccAddress = EmailForm.$formWrapper.data(EmailForm.CC_ADDRESS);
    EmailForm.staticSubject = EmailForm.$formWrapper.data(EmailForm.STATIC_SUBJECT);
    EmailForm.ajaxPath = EmailForm.$formWrapper.data(EmailForm.NODE_PATH);
    EmailForm.bindSubmitButtonListener();
    EmailForm.handleResetListener();
  },

  oraganizeData : function (data) {
    let formData = {};
    let valueArray = data.split("&");
    valueArray.forEach( val => {
      let key = val.split("=")[0];
      if(key !== "ignore"){
        let value = val.split("=")[1];
        formData[key] = value;
      }
    })
    formData["toAddress"] = EmailForm.toAddress;
    formData["ccAddress"] = EmailForm.ccAddress;
    formData["staticSubject"] = (formData["dynamic-subject"]) ? formData["dynamic-subject"] : EmailForm.staticSubject;
    let files = $('#email-form').children().find('input[type="file"]');
    $(files)?.each(function(index){
      let attachedFile = files[index].files[0];
      if(attachedFile != null) {
        // Getting file name alone and removing extension
        let fileName = attachedFile.name;
        let names = fileName.split(".");
        names.pop();
        let finalName = names.join(".");
        if(attachedFile !== undefined){ // attachment is used to filter when decodingURI
          formData["attachment"+finalName] = attachedFile;
        }
      }
    });
    return formData;
  },

  handleMailConfirmation : function () {
    if($("#sendCopy").is(":checked")){ // Check if user has opted to send a copy
      let userEmail = $("#userEmailId");
      let userEmailConfirmation = $("#userEmailConfirmationId");
      let emailRegEx = new RegExp("[a-zA-Z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}");
      let errorMessage = $(".mail-confirmation-error");
      let userEmailVal = $.trim(userEmail.val());
      let userEmailConfirmationVal = $.trim(userEmailConfirmation.val());
      if(emailRegEx.test(userEmailVal) && emailRegEx.test(userEmailConfirmationVal)) {
        if(userEmailVal !== userEmailConfirmationVal){
          errorMessage.text("Email addresses do not match")
          errorMessage.show();
          return false;
        }
      } else {
        errorMessage.text("Please enter a valid email address")
        errorMessage.show();
        return false
      }
      errorMessage.hide();
      return true;
    }
  },

  bindSubmitButtonListener : function () {
    let formMessageSuccess = $(".email-form-message-success");
    let formMessageFailure = $(".email-form-message-failure");
    let emailForm = $('#email-form');
    emailForm.on('submit', function(event) {
      formMessageSuccess.hide();
      formMessageFailure.hide();
      event.preventDefault();
      if(($("#sendCopy").is(":checked") && EmailForm.handleMailConfirmation()) || !($("#sendCopy").is(":checked"))){
        let formValues;
        formValues = EmailForm.oraganizeData($(emailForm).serialize());
        const formData = new FormData();
        Object.entries(formValues).forEach(([key,value]) => {
          if(key.includes("attachment")) {
            let fileKey = key.replace("attachment",""); // Replace with original name back
            formData.append(fileKey,value);
          } else {
            formData.append(key,decodeURIComponent(value));
          } 
        });
        $.ajax({
          type: "POST",
          url: EmailForm.ajaxPath + EmailForm.URL_EXTENSION,
          data: formData,
          processData: false,
          contentType: false,
          dataType: 'text',
          success: function (response) {
            if(response === EmailForm.SUCCESS_RESPONSE){
              $(formMessageSuccess).show();
            } else {
              $(formMessageFailure).show();
            }
          },
          error: function (err) {
            $(formMessageFailure).show();
          }
        });
        $(emailForm).trigger("reset");
      }
    });
  },

  handleResetListener : function () {
    let emailForm = $('#email-form');
    emailForm.on("reset", () => {
      $(".mail-confirmation-error").hide();
      $(".send-copy-email").hide();

    });
  }
}

$(function () {
  $(".email-form-message-success").hide();
  $(".email-form-message-failure").hide();
  $(".send-copy-email").hide();
  $(".mail-confirmation-error").hide();
  let sendCopyCheckBox = $("#sendCopy");
  sendCopyCheckBox.change(function () { 
    if(sendCopyCheckBox.is(":checked")){
      $(".send-copy-email").show();
    } else {
      $(".send-copy-email").hide();
    }
  });
  EmailForm.init();
});
$(document).ready(function() {
    $("h1").each(function(index, ele) {
       $(ele).html("<div class='blue-underline'>"+$(ele).html()+"</div>");
   });
});