import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'c3c71c3e821a4caeb4cdc8f29b98a9e2'
                    }
                    'dashboard-api': {
                        table: 'sys_ws_definition'
                        id: 'a8f31ad263b843479fd9bd98e2ab87af'
                    }
                    'dashboard-data-route': {
                        table: 'sys_ws_operation'
                        id: '4ceca5a6a74d4248a2800b0aef85764c'
                    }
                    'financial-dashboard-menu': {
                        table: 'sys_app_application'
                        id: 'a3d91937b9c4480fbbe5976c7363678f'
                    }
                    'financial-dashboard-module': {
                        table: 'sys_app_module'
                        id: 'cfa347dea73f4e97ae582f3296f55bfe'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '6f9e97779b04474aa0fb4136a10f1bfc'
                    }
                    'project-database': {
                        table: 'x_snc_financial_kp_project'
                        id: 'ce5e7fb2245b44139ef96e1ce4c757ac'
                    }
                    'project-ecommerce': {
                        table: 'x_snc_financial_kp_project'
                        id: 'ed2056e8b8b84128bdc7f2934d5b4256'
                    }
                    'project-marketing': {
                        table: 'x_snc_financial_kp_project'
                        id: '5b017b2efd7843d5a4c26374e0c6781a'
                    }
                    'project-mobile-app': {
                        table: 'x_snc_financial_kp_project'
                        id: 'd28a6ea668fd4d1e8249f886a5994990'
                    }
                    'project-website-redesign': {
                        table: 'x_snc_financial_kp_project'
                        id: '73424fcebf354c5a912b630ce1422ead'
                    }
                    'revenue-apr': {
                        table: 'x_snc_financial_kp_monthly_revenue'
                        id: '556add9a8cf4456c96102294928739b1'
                    }
                    'revenue-feb': {
                        table: 'x_snc_financial_kp_monthly_revenue'
                        id: '50cb915906084bb1b5f0e22146a95ce7'
                    }
                    'revenue-jan': {
                        table: 'x_snc_financial_kp_monthly_revenue'
                        id: '085d9637608f446fb57aaeecfd0d4969'
                    }
                    'revenue-jun': {
                        table: 'x_snc_financial_kp_monthly_revenue'
                        id: 'f43720bd46a047d29bad84fb236e0fbf'
                    }
                    'revenue-mar': {
                        table: 'x_snc_financial_kp_monthly_revenue'
                        id: 'e927b9a1d5ae42e48947efe20defa623'
                    }
                    'revenue-may': {
                        table: 'x_snc_financial_kp_monthly_revenue'
                        id: 'ede46c9378f0445ba9a63d9ae2163e80'
                    }
                    src_server_dashboardHandler_js: {
                        table: 'sys_module'
                        id: '1d064710f0f14f028cf042f7115b572c'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '0454983b277349758efc8afd18ac25e0'
                        key: {
                            application_file: '4fa42b89da5f41768abafc26f9f025fa'
                            source_artifact: '89544f9e1d134d9698f6e73726e392bb'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0c10234ca4c8473c8c14cb3c92fda359'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0e3e8c6b61e74e6ca5abca2febb0fa7b'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'spent'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '16d5a9b456a84192957d4a00c7ba9788'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'profit'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '19fbb0d4f5434b8583ae84d5fc1d28c8'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '1f7053a8900a4cf683e4534e5ed63c20'
                        key: {
                            application_file: 'fe9bb7f32cb2481a9f1b87348ba7f138'
                            source_artifact: '89544f9e1d134d9698f6e73726e392bb'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '24d58fad93834d9f8b7ad8d019e98924'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'status'
                            value: 'completed'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2c99c6e7af414bb7a480018c122b596c'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'revenue'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2d3b585a643f4d919dc58a273aef0d37'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'profit'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2fb0744def3849c9b103846f6fe205fe'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'revenue'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '3070f839ae2b4f2f85f20427f1ee7f43'
                        key: {
                            application_file: 'cbe610cf0696461cbfbd91db32530254'
                            source_artifact: '89544f9e1d134d9698f6e73726e392bb'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '3165593f92614c12bd4172eb36a29079'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3f9d77841a24457b81cc9bda1e38a86a'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'budget'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '413607bb4dbb444c8faa65acefd873c2'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '41a7e70248424ec68419b2c0cdebbf30'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4e4971bf7d2a46e5a9dbfc4816654f1f'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'month_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4f1b5f1929cc4a138976c73abaf0d384'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '4fa42b89da5f41768abafc26f9f025fa'
                        key: {
                            name: 'x_snc_financial_kp/main'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '51239151492e456fa02c45807201d6b7'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'year'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '518134b9594941858cc0d8af4f135172'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'year'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '523967c2f781455db7d3d385d891b183'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'status'
                            value: 'on_hold'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '52b0fd8c781f42b1ab6d7c3ce7b2c6a3'
                        key: {
                            name: 'x_snc_financial_kp_project'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '52c091eb3e4843319e865bb6f567ded2'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '574f335e86c74c9fb93116ed0582f2d8'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'month_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6a6334e3395b4e57b43e3ef951fd0af8'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6d6f77f2ba8a49a287f1bc628326493b'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '74b9561a8255404cacd121f18017d822'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'revenue'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '89544f9e1d134d9698f6e73726e392bb'
                        key: {
                            name: 'x_snc_financial_kp_dashboard.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '8df44b364709444095a09eba8033d63c'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9da8bdb2f03f4b769728a7eca313eb61'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'budget'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a423cd5897254837a60e9455c0f0ca6d'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'spent'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'bf66d3e4d03640d1aea6cf6684629e56'
                        key: {
                            name: 'x_snc_financial_kp_project'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c1e5a6b4552d4318b7bcb44a0426af8b'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'sort_order'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c3905f64980b4662a4acd7d5bfbe4f05'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'revenue'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c6bc4a5998ea4451a07e8d73077253dc'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'expenses'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c71462eb262e42b8b2c2a937553c151e'
                        key: {
                            name: 'x_snc_financial_kp_project'
                            element: 'status'
                            value: 'in_progress'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'cbe610cf0696461cbfbd91db32530254'
                        key: {
                            endpoint: 'x_snc_financial_kp_dashboard.do'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ed538f5c0e3b439c9f83cb4a377cf05f'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'sort_order'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f4402f7b0c4f4535a40096c5a6842a25'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f4fc38147c1541b2a42df3c4325f9ac1'
                        key: {
                            name: 'x_snc_financial_kp_monthly_revenue'
                            element: 'expenses'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'fe9bb7f32cb2481a9f1b87348ba7f138'
                        key: {
                            name: 'x_snc_financial_kp/main.js.map'
                        }
                    },
                ]
            }
        }
    }
}
