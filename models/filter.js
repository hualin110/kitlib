const {
  MODULE_XINFANG,
  MODULE_ERSHOUFANG,
  MODULE_ZUFANG,
  MODULE_XIAOQU,
  MODULE_SCHOOL,
} = require('./../utils/consts');
const api = require('./../utils/api');
const config = require('./../utils/config');

let promiseMap;
//esf,xf,xq
//region,scope,railway,other
const dataContentType = {
  REGION: 'Region',
  SUBWAY: 'Subway',
  OTHER: 'Other'
};

function getRegionsOrRailways(source=MODULE_ERSHOUFANG, contentType = dataContentType.OTHER) {
  const citycode = config.nowCityCode;
  const cacheKey = `${citycode}_${source}_${contentType}`;
  if (!promiseMap) {
    promiseMap = new Map();
  }
  if (promiseMap.has(cacheKey)) {
    return promiseMap.get(cacheKey);
  } else {
    let reqPromise;
    switch (source) {
      case MODULE_ERSHOUFANG:
      case MODULE_ZUFANG:
        if (contentType === dataContentType.REGION) {
          reqPromise = getEsfRegions();
        } else if (contentType === dataContentType.SUBWAY) {
          reqPromise = getEsfRailways();
        } else if (contentType === dataContentType.OTHER) {
          reqPromise = getEsfFilters();
        }
        break;
      case MODULE_XINFANG:
        if (contentType === dataContentType.REGION) {
          reqPromise = getXfRegions();
        } else if (contentType === dataContentType.SUBWAY) {
          reqPromise = getXfRailways();
        } else if (contentType === dataContentType.OTHER) {
          reqPromise = getEsfFilters();
        }
        break;
      case MODULE_XIAOQU:
        if (contentType === dataContentType.REGION) {
          reqPromise = getXqRegions();
        } else if (contentType === dataContentType.SUBWAY) {
          reqPromise = getEsfRailways();
        } else if (contentType === dataContentType.OTHER) {
          reqPromise = getEsfFilters();
        }
        break;
    }
    promiseMap.set(cacheKey, reqPromise);
    return reqPromise;
  }
}

function getEsfRegions() {
  return api.getAreaSearchList().then((res) => {
    if (res && res.data.ResultNo == 0 && res.data.Result) {
      let regions = res.data.Result || [];
      return regions.map((region) => {
        let scopes = region.GScopeList || [];
        return {
          name: region.GScopeName,
          id: region.GScopeId,
          scopes: scopes.map((scope) => {
            return {
              name: scope.GScopeName,
              id: scope.GScopeId,
            }
          })
        };
      });
    }
  });
}

function getEsfRailways() {
  return api.getSubwaySearchList().then((res) => {
    if (res && res.data.ResultNo == 0 && res.data.Result) {
      let raillines = res.data.Result;
      return raillines.map((railline) => {
        let railwayList = railline.RailWayList || [];
        let railways = railwayList.map((railway) => {
          return {
            name: railway.RailWayName || '',
            id: railway.RailWayID || ''
          };
        });
        return {
          name: railline.RailLineName || '',
          id: railline.RailLineID || '',
          railways: railways || []
        };
      });
    }
  });
}

async function getEsfFilters() {
  return api.getMoreSearchList().then((res) => {
    if (res && res.data.ResultNo == 0 && res.data.Result) {
      let searchData = res.data.Result || [];
      return searchData.reduce(function (map, cur) {
        let key = cur['Name'] || '';
        let values = cur['SearchDataItemList'] || [];
        let newValues = values.map((item) => ({
          id: item.ID,
          label: item.Text,
          value: item.Value
        }));
        map.set(key, newValues);
        return map;
      }, new Map());
    }
  });
}

function getXfRegions() {
  return api.getNewHouseAreas().then((res) => {
    if (res && res.data.ResultNo == 0 && res.data.Result) {
      let regions = res.data.Result || [];
      return regions.map((region) => {
        let regionInfo = region['District'] || {};
        let scopeList = region['GscopeEsts'] || {};
        let scopes = scopeList.map((scope) => {
          let scopeInfo = scope['District'] || {};
          return {
            name: scopeInfo.GScopeCnName || '',
            id: scopeInfo.GScopeId || '',
          };
        });
        return {
          name: regionInfo.GScopeCnName || '',
          id: regionInfo.GScopeId || '',
          scopes: scopes || []
        }
      });
    }
  });
}

function getXfRailways() {
  return api.getNewHouseRailways().then((res) => {
    if (res && res.data.ResultNo == 0 && res.data.Result) {
      let railways = res.data.Result || [];
      let railMap = [];
      railways.forEach((railway) => {
        let railLine;
        let matchRailLines = railMap.filter((railline) => railline.id == railway.RailLine);
        if (matchRailLines && matchRailLines[0]) {
          railLine = matchRailLines[0];
        } else {
          railLine = {
            id: railway.RailLine || '',
            name: railway.RailLineName || '',
            railways: []
          }
          railMap.push(railLine);
        }
        railLine.railways.push({
          id: railway.RailWay || '',
          name: railway.RailWayName || ''
        });
      });
      return railMap;
    }
  });
}

function getXqRegions() {
  return api.getEstateAreaList({
    hasEstate: true,
    isLoadBlocks: true
  }).then((res) => {
    if (res && res.data.ResultNo == 0 && res.data.Result) {
      let regions = res.data.Result || [];
      return regions.map((region) => {
        let scopes = region.GScopeList || [];
        return {
          name: region.GScopeName,
          id: region.GScopeId,
          scopes: scopes.map((scope) => {
            return {
              name: scope.GScopeName,
              id: scope.GScopeId,
            }
          })
        };
      });
    }
  });
}

module.exports = {
  getRegionsOrRailways
}